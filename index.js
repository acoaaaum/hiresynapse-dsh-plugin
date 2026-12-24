/**
 * HireSynapse — Host half.
 *
 * A local-first AI headhunter workbench: connect a folder, and documents
 * become talent / job / client / pipeline records, with the originals filed
 * into place and linked back into the workbench.
 */

import z from '@deepseek-ai/schemastery'

import { createBridgeRoute } from './lib/bridge.js'
import { HireSynapseService } from './lib/service.js'
import { createToolDefinitions } from './lib/tools.js'

export const name = 'hiresynapse'

export const Config = z.object({
  defaultSource: z.string().default('').description('首次启动时默认连接的数据源文件夹；可在工作台里更换'),
  dataDir: z.string().default('').description('插件数据目录；默认 $DSH_HOME/data/hiresynapse'),
  autoScanMinutes: z.number().min(0).max(1440).default(1).description('自动扫描间隔（分钟），0 表示关闭'),
  allowAgentWrites: z.boolean().default(false).description('允许 Agent 工具写入备注与流程'),
})

export function apply(ctx, config) {
  const service = new HireSynapseService(ctx, config ?? {})

  ctx.effect(() => () => service.dispose(), 'hiresynapse: dispose')

  ctx.inject(
    ['systemPrompt'],
    (inner) => {
      inner.effect(() => {
        const offContext = inner.systemPrompt.context({
          name: 'hiresynapse:page',
          order: 9600,
          interpolate: false,
          text: (context) => {
            const sessionId = (context && context.session && context.session.id)
              || (context && context.agent && context.agent.session ? context.agent.session.id : '')
            return service.companionContextFor(sessionId)
          },
        })
        const offSection = inner.systemPrompt.section({
          name: 'hiresynapse:workbench',
          order: 9500,
          interpolate: false,
          text: () => service.workbenchPrompt(),
        })
        return () => {
          offSection()
          offContext()
        }
      }, 'hiresynapse: prompts')
    },
    'hiresynapse: prompts',
  )

  ctx.inject(
    ['connection'],
    (inner) => {
      inner.effect(() => {
        const dispose = inner.connection.fetch.register(createBridgeRoute(service))
        return () => {
          if (typeof dispose === 'function') void dispose()
        }
      }, 'hiresynapse: bridge')
    },
    'hiresynapse: bridge',
  )

  ctx.inject(
    ['tools'],
    (inner) => {
      inner.effect(() => {
        const disposers = createToolDefinitions(service, { allowAgentWrites: Boolean(config?.allowAgentWrites) }).map((tool) =>
          inner.tools.register(tool),
        )
        return () => {
          for (const dispose of disposers) {
            if (typeof dispose === 'function') dispose()
          }
        }
      }, 'hiresynapse: tools')
    },
    'hiresynapse: tools',
  )

  ctx.inject(
    ['timer'],
    (inner) => {
      inner.effect(() => inner.interval(() => service.onTick(), 30000), 'hiresynapse: ticker')
    },
    'hiresynapse: ticker',
  )
}
