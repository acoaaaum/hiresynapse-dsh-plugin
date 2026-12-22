/**
 * Two-level direction taxonomy used by both talent and job records.
 *
 * The tree is data (not database schema), so adding a third level later only
 * means adding children; existing tags keep their stable node ids.
 *
 * Every leaf carries a short `summary` for the quick tagging pass and a full
 * `definition` (inclusion / exclusion / signals / boundaries) for the deep
 * pass and for humans reading the tag board.
 */

function definition(concept, include, exclude, signals, boundaries) {
  const lines = ['## 定义', concept, '', '## 纳入标准']
  for (const item of include) lines.push(`- ${item}`)
  lines.push('', '## 排除标准')
  for (const item of exclude) lines.push(`- ${item}`)
  lines.push('', '## 识别信号')
  for (const item of signals) lines.push(`- ${item}`)
  lines.push('', '## 边界判定')
  for (const item of boundaries) lines.push(`- ${item}`)
  return lines.join('\n')
}

const node = (id, label, summary, aliases, concept, include, exclude, signals, boundaries) => ({
  id,
  label,
  summary,
  aliases,
  definition: definition(concept, include, exclude, signals, boundaries),
})

export const DEFAULT_TAXONOMY = {
  version: 1,
  domains: [
    {
      id: 'ai-infra',
      label: 'AI Infra',
      color: '#1D9BF0',
      children: [
        node(
          'ai-infra.training',
          '训练系统',
          '训练框架、并行策略、训练性能与容错',
          ['训练框架', '分布式训练', 'Training Infra'],
          '开发和优化大规模分布式训练系统，目标是让数千至数万张 GPU 高效协同完成超大模型训练。一句话：这是"造训练工具的人"，而不是"用工具训模型的人"。',
          [
            '开发或深度改造训练框架本身（Megatron-LM、DeepSpeed、TorchTitan、FSDP 等），而非仅作为使用者调用',
            '设计或实现数据并行、张量并行、流水线并行、专家并行（MoE）、序列并行等并行策略',
            '负责训练性能优化：MFU 提升、显存优化（ZeRO、重计算、offload）、计算-通信重叠（overlap）',
            '在框架内部实现大规模训练容错与弹性：checkpoint、弹性训练、慢节点规避',
          ],
          [
            '只写"熟悉/使用 Megatron、DeepSpeed 训练"，产出是模型而非框架代码 → 归模型算法（预训练）',
            '只有单机或小规模训练经验，以写训练脚本、调参为主',
            '做集群层面的故障检测、监控告警、资源调度 → 归集群调度',
            '工作主体是通信库（NCCL 等）本身的开发优化 → 归通信与网络',
          ],
          ['职位名：训练框架工程师、分布式训练工程师、机器学习系统工程师（训练方向）、Training Infra Engineer', '关键词：Megatron-LM、DeepSpeed、TorchTitan、FSDP、ZeRO、张量并行、流水线并行、专家并行、MFU、重计算、计算通信重叠', '简历信号：支撑 XXB 参数模型预训练、MFU 从 x% 提升到 y%、给开源训练框架提交 PR、来自大模型公司 Training Infra 团队'],
          ['与模型算法：懂分布式训练不等于本方向；看产出是训练框架/并行策略，还是用框架完成预训练', '与集群调度：框架代码内的容错/弹性归本方向；集群监控、告警、资源调度归集群调度', '与通信与网络：框架层调用通信原语实现并行归本方向；优化通信库/网络本身归通信与网络'],
        ),
        node(
          'ai-infra.inference',
          '推理系统',
          '推理引擎、KV Cache、吞吐/延迟优化',
          ['推理引擎', 'LLM Serving', 'Inference'],
          '面向大模型和深度学习在线推理的引擎与运行时，目标是在给定硬件上做到低延迟、高吞吐、低成本地服务模型。',
          ['开发推理引擎/运行时（vLLM、SGLang、TensorRT-LLM、TGI 等）或深度改造其调度、KV Cache、批处理', '实现 continuous batching、PagedAttention、投机解码、量化推理、多卡并行推理等推理优化', '负责推理吞吐、延迟、显存、成本优化，并能量化收益'],
          ['只是调用 vLLM/TensorRT 部署业务模型，不改造引擎', '模型算法本身的推理能力优化（如推理模型训练）', '训练系统/训练框架'],
          ['职位名：推理引擎工程师、LLM Serving、推理优化工程师、Inference Engineer', '关键词：vLLM、SGLang、TensorRT-LLM、KV Cache、continuous batching、PagedAttention、投机解码、量化推理、吞吐/延迟优化'],
          ['与模型服务与部署平台：引擎内核/运行时归本方向；平台化部署、路由、扩缩容归模型服务与部署平台', '与模型算法：推理侧算法研究（如 speculative decoding 训练）看最终产出是模型还是系统', '与训系统：训练框架归训练系统，推理引擎归本方向'],
        ),
        node(
          'ai-infra.compiler',
          '算子与编译优化',
          'CUDA/Triton 算子、编译器、图优化与芯片适配',
          ['算子开发', 'AI 编译器', 'CUDA'],
          '面向深度学习/大模型的算子库、编译器、图优化和代码生成，把模型高效映射到 GPU/NPU 等硬件。',
          ['CUDA/Triton 算子开发、算子融合、手写高性能 kernel', '图编译器、MLIR/TVM、算子调度、自动调优、代码生成', '芯片适配、算子库建设、推理/训练算子性能优化'],
          ['只调用现成算子写模型，不做算子/编译层工作', '纯硬件设计、芯片验证（归硬件/芯片方向）', '训练框架或推理引擎整体，但工作不涉及算子/编译层'],
          ['职位名：算子开发工程师、AI 编译器工程师、高性能计算工程师', '关键词：CUDA、Triton、MLIR、TVM、TileLang、算子融合、图优化、自动调优、NPU 适配'],
          ['与推理系统：推理引擎整体归推理系统；算子/编译层归本方向', '与通信与网络：通信算子/通信库本身归通信与网络', '与芯片硬件：用软件栈把模型跑好归本方向；芯片架构/验证归硬件'],
        ),
        node(
          'ai-infra.scheduling',
          '集群调度',
          'GPU 集群资源调度、编排、容错与运维',
          ['集群调度', 'Kubernetes', 'GPU 集群'],
          '面向 AI 训练/推理的大规模 GPU/CPU 集群资源调度、任务编排、容错与运维，让任务稳定高效运行。',
          ['Kubernetes/Slurm/自研调度器、资源配额、拓扑感知、队列与优先级', '故障检测、自愈、弹性伸缩、慢节点处理、集群可观测性', 'GPU 集群建设、运维平台、训练/推理任务编排'],
          ['训练框架内部的弹性/checkpoint 机制（归训练系统）', '纯机房/硬件运维、纯企业 IT 运维', '业务服务的发布与稳定性（归云原生/SRE）'],
          ['职位名：集群调度工程师、AI 平台工程师、GPU 集群工程师、SRE（AI Infra）', '关键词：Kubernetes、Slurm、GPU 调度、资源管理、拓扑感知、故障自愈、弹性伸缩'],
          ['与训练系统：框架内弹性训练归训练系统；集群层面调度归本方向', '与云原生/SRE：通用业务云原生归工程开发；AI 集群调度归本方向', '与模型服务与部署平台：集群资源层 vs 在线服务层'],
        ),
        node(
          'ai-infra.network',
          '通信与网络',
          'NCCL、RDMA、集合通信与网络优化',
          ['NCCL', 'RDMA', '集合通信'],
          '面向 AI 集群和训练/推理的通信库、网络协议、拓扑与性能优化。',
          ['NCCL/RCCL/自研通信库、集合通信、AllReduce/AllToAll 优化', 'RDMA、RoCE/IB、网络拓扑、拥塞控制、通信-计算重叠', '大规模集群网络架构与性能调优'],
          ['在训练框架中调用通信原语实现并行策略（归训练系统）', '纯企业网络运维、办公网络', '业务后端服务之间的网络调用'],
          ['职位名：通信库工程师、高性能网络工程师、集合通信工程师', '关键词：NCCL、RDMA、IB、RoCE、AllReduce、集合通信、通信优化、网络架构'],
          ['与训练系统：框架层并行策略归训练系统；通信库/网络本身归本方向', '与集群调度：网络调度/拓扑感知看主要产出是网络还是调度', '与基础软件：通用分布式网络归基础软件，AI 专用通信归本方向'],
        ),
        node(
          'ai-infra.serving',
          '模型服务与部署平台',
          '模型上线、路由、扩缩容、多租户平台',
          ['模型服务', 'Model Serving', '推理平台'],
          '把模型变成可上线服务的平台与基础设施，负责部署、扩缩容、路由、灰度、监控和多租户。',
          ['模型服务平台、推理网关、Serverless 推理、模型版本与发布', '多模型路由、流量灰度、弹性扩缩容、成本治理', 'MLOps 的在线部署侧、模型服务可观测性'],
          ['推理引擎内核/运行时（归推理系统）', '业务后端服务开发', '纯 DevOps/云原生（归云原生）'],
          ['职位名：模型服务工程师、推理平台工程师、MLOps 工程师（部署方向）', '关键词：Model Serving、KServe、Seldon、推理平台、模型网关、灰度发布、弹性扩缩容'],
          ['与推理系统：引擎性能 vs 平台产品/部署', '与 AI 工程化/MLOps：训练流水线/实验管理 vs 在线服务', '与云原生：通用平台能力 vs AI 模型服务'],
        ),
        node(
          'ai-infra.storage',
          '数据与存储系统',
          '训练数据存储、Checkpoint、向量库与 IO 优化',
          ['存储系统', '数据基础设施', '向量数据库'],
          '面向 AI 训练/推理的数据存储、读取、缓存与数据基础设施。',
          ['分布式文件系统、对象存储、数据湖/仓、缓存、IO 优化', '训练数据加载、Checkpoint 存储、数据集版本', '向量数据库、检索基础设施'],
          ['业务数据仓库/BI（归数据工程）', '纯 DBA、纯运维', '数据标注/数据运营'],
          ['职位名：存储工程师、AI 数据基础设施工程师、向量数据库工程师', '关键词：分布式存储、对象存储、数据湖、缓存、Checkpoint、向量库、IO 优化'],
          ['与数据工程/数据平台：AI 训练数据基础设施 vs 业务数据平台', '与训练系统：框架内数据加载 vs 存储系统本身', '与模型服务：在线服务存储 vs 训练数据存储'],
        ),
      ],
    },
    {
      id: 'model-algo',
      label: '模型算法',
      color: '#7856FF',
      children: [
        node(
          'model-algo.pretraining',
          '基座模型/预训练',
          '通用基座模型预训练、数据配比、Scaling',
          ['预训练', '基座模型', 'LLM'],
          '从零或继续预训练通用基座大模型，关注数据、架构、规模化训练与基础能力。',
          ['LLM/多模态基座模型预训练、数据配比与清洗策略', '模型架构、Scaling Law、长上下文、Tokenizer', '基座能力评测与预训练实验'],
          ['只做微调/后训练（归后训练）', '训练框架/系统（归 AI Infra 训练系统）', '纯数据标注/数据运营'],
          ['职位名：预训练算法工程师、基座模型研究员、LLM 算法工程师', '关键词：预训练、基座模型、Scaling Law、数据配比、Tokenizer、长上下文'],
          ['与训练系统：造训练工具 vs 用工具训模型', '与后训练：预训练 vs SFT/RLHF/对齐', '与多模态：通用语言基座 vs 多模态专项模型（看主体）'],
        ),
        node(
          'model-algo.post-training',
          '后训练/对齐',
          'SFT、RLHF/DPO、对齐与数据合成',
          ['后训练', '对齐', 'RLHF'],
          '在基座模型上做 SFT、RLHF/DPO、对齐和推理增强，提升指令遵循、偏好与安全性。',
          ['SFT、RLHF、DPO/PPO、奖励模型、偏好数据', '数据合成、对齐评测、推理能力后训练', '模型安全/价值观对齐'],
          ['基座预训练', '应用层 prompt 工程/业务 Agent（归应用算法）', '纯标注/数据运营'],
          ['职位名：后训练算法工程师、对齐研究员、RLHF 工程师', '关键词：SFT、RLHF、DPO、PPO、Reward Model、数据合成、对齐'],
          ['与 Agent 模型能力：通用对齐 vs Agent 专项训练', '与应用算法：模型训练 vs 应用实现', '与数据与评测：数据体系归数据评测，训练方法归本方向'],
        ),
        node(
          'model-algo.agent-model',
          'Agent模型能力与推理',
          '工具调用、规划、Agentic RL 与推理模型',
          ['Agent 模型', 'Tool Use', '推理模型'],
          '让模型具备工具调用、规划、多步推理、记忆等 Agent 能力的模型侧训练与评测。',
          ['工具调用/Function Calling 训练、Agentic RL、多步规划', '长程任务、记忆、推理时计算、推理模型训练', 'Agent 能力评测与基准'],
          ['用现成模型搭 Agent 应用（归 LLM/Agent 应用）', '纯 prompt 工程/工作流编排', '基座预训练/通用后训练'],
          ['职位名：Agent 算法工程师、推理模型研究员、Agentic RL 工程师', '关键词：Agent、Tool Use、Function Calling、Agentic RL、规划、推理模型、SWE-bench'],
          ['与应用算法（LLM/Agent 应用）：模型能力训练 vs 业务应用实现', '与后训练：通用对齐 vs Agent 专项能力', '与基座：专项能力训练 vs 通用预训练'],
        ),
        node(
          'model-algo.multimodal-understanding',
          '多模态理解',
          'VLM、图文/视频/文档理解与 OCR',
          ['多模态理解', 'VLM', 'Document AI'],
          '视觉/视频/文档等多模态输入的理解模型，做感知、OCR、视觉问答、文档理解。',
          ['VLM、图文/视频理解、视觉问答', 'OCR/文档解析、视觉定位、多模态评测', '多模态基础模型的理解侧'],
          ['图像/视频生成（归多模态生成）', '传统 CV 检测/分割（看是否大模型；纯 CV 归具身感知或垂直行业）', '应用层调用多模态 API'],
          ['职位名：多模态算法工程师、VLM 研究员、Document AI 工程师', '关键词：VLM、多模态理解、视觉问答、OCR、Document AI、Grounding'],
          ['与具身感知：通用视觉理解 vs 机器人专用感知', '与多模态生成：理解 vs 生成', '与模型算法其他方向：多模态能力 vs 语言基座'],
        ),
        node(
          'model-algo.multimodal-generation',
          '多模态生成',
          '文生图/视频、Diffusion、3D 生成',
          ['生成模型', 'Diffusion', '文生视频'],
          '图像/视频/3D/音频生成模型与可控生成。',
          ['Diffusion/自回归生成、文生图/视频、3D 生成', '编辑/可控生成、生成评测', '多模态生成基础模型'],
          ['多模态理解（归多模态理解）', '传统渲染/设计工具', '应用层调用生成 API'],
          ['职位名：生成算法工程师、文生视频研究员、Diffusion 工程师', '关键词：Diffusion、文生图、文生视频、3D 生成、可控生成'],
          ['与语音/音频模型：音频生成归语音方向', '与多模态理解：生成 vs 理解', '与具身智能：机器人仿真数据生成看产出'],
        ),
        node(
          'model-algo.speech',
          '语音/音频模型',
          'ASR、TTS、语音大模型与音频理解',
          ['语音识别', 'TTS', 'Speech LLM'],
          '语音识别、合成、音频理解与生成模型。',
          ['ASR、TTS、语音克隆、音频理解', '端到端语音大模型、语音交互、音频生成', '语音评测与数据'],
          ['纯音频工程/播放器', '通用多模态（看主体是否语音）', '硬件/声学结构'],
          ['职位名：语音算法工程师、ASR/TTS 工程师、Speech LLM 研究员', '关键词：ASR、TTS、Speech LLM、语音合成、音频理解、Whisper'],
          ['与多模态生成：音频生成归本方向', '与工程开发：语音应用集成看产出是模型还是工程', '与模型算法：语音专项 vs 通用多模态'],
        ),
        node(
          'model-algo.data-eval',
          '数据与评测',
          '训练数据体系、合成数据、Benchmark 与评测',
          ['数据工程', 'Benchmark', 'Eval'],
          '模型训练数据构建、清洗、合成与评测体系。',
          ['预训练/后训练数据配比、清洗、合成', '标注体系、数据质量、数据飞轮', 'Benchmark、自动评测、红队/安全评测'],
          ['纯标注执行/数据运营', '业务数据平台（归数据工程/数据平台）', '模型训练方法本身'],
          ['职位名：数据算法工程师、评测工程师、Data for AI', '关键词：数据配比、数据合成、Benchmark、Eval、数据质量、标注体系'],
          ['与数据工程/数据平台：模型数据 vs 业务数据', '与后训练：数据体系侧重归本方向，训练方法归后训练', '与基座/多模态：数据评测 vs 模型训练'],
        ),
        node(
          'model-algo.ai-science',
          'AI for Science',
          'AI 解决生物/化学/材料/气象等科学问题',
          ['AI4Science', '科学大模型', '蛋白质'],
          '用 AI 解决生物、化学、材料、气象、物理等科学问题。',
          ['蛋白质/分子/材料、科学大模型', '科学计算+AI、实验闭环、科学数据', '气象/地球科学等科学预测'],
          ['通用大模型（归基座/多模态）', '行业业务应用（归垂直行业算法）', '纯科学研究无 AI 方法'],
          ['职位名：AI4Science 研究员、计算生物学家、材料 AI 工程师', '关键词：AI4Science、蛋白质、分子生成、材料发现、气象模型'],
          ['与垂直行业算法：科学研究 vs 行业落地', '与基座模型：科学专用模型 vs 通用基座', '与数据评测：科学数据体系归本方向或数据评测（看主体）'],
        ),
      ],
    },
    {
      id: 'embodied',
      label: '具身智能',
      color: '#F91880',
      children: [
        node(
          'embodied.robot-systems',
          '机器人系统与部署',
          '整机/软硬件系统、ROS、真机部署',
          ['机器人系统', 'ROS', '真机部署'],
          '机器人整机/系统集成、软硬件协同、真机部署与工程化。',
          ['机器人系统架构、软硬件集成、ROS', '真机部署、测试、量产工程', '机器人平台与工具链'],
          ['纯算法研究（归 VLA/控制/感知）', '纯机械结构设计', '传统工业自动化集成（看 AI 含量）'],
          ['职位名：机器人系统工程师、ROS 工程师、机器人部署工程师', '关键词：机器人系统、ROS、真机部署、整机、软硬件协同'],
          ['与 VLA/控制：系统集成 vs 模型/算法', '与操作与抓取：系统平台 vs 操作任务', '与仿真：真机系统 vs 仿真设施'],
        ),
        node(
          'embodied.sim2real',
          '仿真、数据与 Sim2Real',
          '仿真器、合成数据、域随机化与 Sim2Real',
          ['仿真', 'Sim2Real', '合成数据'],
          '机器人仿真环境、合成数据、Sim2Real 迁移与数据基础设施。',
          ['仿真器、场景生成、合成数据、域随机化', 'Sim2Real、数据采集/标注', '机器人数据基础设施'],
          ['纯游戏/影视仿真', '纯数据标注执行', '真机系统集成（归机器人系统）'],
          ['职位名：仿真工程师、Sim2Real 研究员、机器人数据工程师', '关键词：Isaac Sim、MuJoCo、Sim2Real、合成数据、域随机化、数据采集'],
          ['与模仿学习/RL：数据/仿真设施 vs 算法', '与机器人系统：仿真 vs 真机部署', '与模型算法数据评测：机器人数据 vs 通用模型数据'],
        ),
        node(
          'embodied.imitation-rl',
          '模仿学习/强化学习',
          'BC、Diffusion Policy、RL 与策略学习',
          ['模仿学习', '强化学习', '策略学习'],
          '机器人策略学习，含模仿学习、强化学习、真机/仿真训练。',
          ['BC、Diffusion Policy、RL/离线 RL、真机 RL', '策略学习、奖励设计、训练框架', '策略评测与泛化'],
          ['大模型 VLA 预训练（归 VLA）', '纯控制理论', '仿真平台/数据基础设施'],
          ['职位名：机器人学习算法工程师、强化学习工程师、策略学习研究员', '关键词：模仿学习、强化学习、Diffusion Policy、RL、策略'],
          ['与 VLA：专用任务策略 vs 通用基础模型', '与控制：学习型策略 vs 经典控制', '与仿真：算法 vs 仿真设施'],
        ),
        node(
          'embodied.perception',
          '机器人感知',
          '3D 视觉、SLAM、位姿与多传感器融合',
          ['机器人感知', '3D 视觉', 'SLAM'],
          '机器人对环境的视觉/点云/触觉感知与状态估计。',
          ['3D 视觉、点云、SLAM、物体检测/位姿', '触觉、多传感器融合、状态估计', '机器人感知系统与数据'],
          ['通用 VLM（归多模态理解）', '纯自动驾驶感知（归垂直行业/自动驾驶）', '图像生成'],
          ['职位名：机器人感知工程师、3D 视觉工程师、SLAM 工程师', '关键词：机器人感知、3D 视觉、SLAM、点云、位姿估计、触觉'],
          ['与多模态理解：通用视觉理解 vs 机器人专用感知', '与导航：感知 vs 定位/规划', '与操作与抓取：感知 vs 操作'],
        ),
        node(
          'embodied.vla',
          '具身基础模型/VLA',
          'Vision-Language-Action 基础模型与跨本体泛化',
          ['VLA', '具身基础模型', 'RT-2'],
          '面向机器人的通用基础模型，视觉-语言-动作（VLA）端到端模型。',
          ['VLA、RT-2/π0 类模型、动作 tokenization', '跨本体泛化、机器人基础模型预训练', '多模态输入到动作输出的模型'],
          ['专用策略学习（归模仿/RL）', '纯 VLM（归多模态理解）', '系统集成（归机器人系统）'],
          ['职位名：VLA 研究员、具身基础模型工程师、Robot Foundation Model', '关键词：VLA、具身基础模型、Vision-Language-Action、RT-2、π0、跨本体'],
          ['与模仿学习：通用基础模型 vs 任务策略', '与多模态理解：输出动作 vs 理解', '与机器人系统：模型 vs 系统集成'],
        ),
        node(
          'embodied.navigation',
          '导航与运动规划',
          'SLAM、路径规划、避障与导航系统',
          ['导航', '路径规划', 'SLAM'],
          '机器人/无人系统的定位、建图、路径与运动规划。',
          ['SLAM、全局/局部规划、避障、导航系统', '自动驾驶规划（看场景）', '多机器人/无人系统导航'],
          ['纯控制执行（归控制）', '纯感知（归机器人感知）', '通用大模型'],
          ['职位名：导航算法工程师、规划控制工程师、SLAM 工程师（导航）', '关键词：导航、SLAM、路径规划、运动规划、避障'],
          ['与感知：感知 vs 规划', '与控制：规划 vs 执行', '与自动驾驶：场景不同但方法相近，按行业/场景标签使用'],
        ),
        node(
          'embodied.control',
          '控制与运动技能',
          'MPC/WBC、力控、全身控制与运动技能',
          ['运动控制', 'MPC', 'WBC'],
          '机器人底层控制、运动控制、全身控制与技能执行。',
          ['MPC、WBC、关节控制、力控', '全身控制、灵巧手控制、运动技能', '控制算法与真机调试'],
          ['高层规划（归导航）', '纯机械设计', '学习型策略（归模仿/RL，交叉看侧重）'],
          ['职位名：运动控制工程师、控制算法工程师、WBC 工程师', '关键词：运动控制、MPC、WBC、力控、全身控制、灵巧手'],
          ['与操作与抓取：控制层 vs 抓取任务', '与强化学习：经典控制 vs 学习型策略', '与导航：执行层 vs 规划层'],
        ),
        node(
          'embodied.manipulation',
          '操作与抓取',
          '抓取、Manipulation、装配与灵巧操作',
          ['抓取', 'Manipulation', '灵巧操作'],
          '机器人操作（manipulation）、抓取、装配等操作任务与系统。',
          ['抓取检测/规划、操作策略、装配', '灵巧操作、任务与技能编排', '操作数据与评测'],
          ['纯底层控制（归控制）', '纯感知（归机器人感知）', '纯 VLA 模型训练（看产出）'],
          ['职位名：机器人操作算法工程师、抓取算法工程师、Manipulation 研究员', '关键词：抓取、操作、Manipulation、装配、灵巧手、Grasp'],
          ['与控制：任务/操作 vs 底层控制', '与 VLA：任务策略 vs 基础模型', '与仿真：操作算法 vs 仿真数据'],
        ),
      ],
    },
    {
      id: 'applied-algo',
      label: '应用算法',
      color: '#00BA7C',
      children: [
        node(
          'applied-algo.search-rec',
          '搜推广',
          '搜索、推荐、广告的召回/排序/策略',
          ['推荐算法', '搜广推', 'CTR'],
          '搜索、推荐、广告的排序/召回/策略算法。',
          ['推荐系统、搜索排序、广告 CTR/CVR', '召回、特征/模型、策略与机制设计', '搜广推全链路算法'],
          ['纯数据工程/后端', '通用 LLM 应用（归 LLM/Agent 应用）', '纯商业投放运营（看是否算法）'],
          ['职位名：推荐算法工程师、搜索算法工程师、广告算法工程师', '关键词：推荐、搜广推、CTR、CVR、召回、排序、特征工程'],
          ['与营销/增长：推荐系统 vs 增长策略', '与数据挖掘/业务预测：在线系统 vs 分析建模', '与 LLM/Agent：传统搜广推 vs 生成式应用'],
        ),
        node(
          'applied-algo.llm-apps',
          'LLM/Agent应用',
          '用 LLM/Agent 构建业务应用与工作流',
          ['LLM 应用', 'Agent 应用', '工作流'],
          '用 LLM/Agent 构建业务应用与产品能力。',
          ['Agent 应用、工作流编排、工具调用', 'Prompt/上下文工程、LLM 应用架构', '业务场景的 LLM 落地与评测'],
          ['模型训练/后训练（归模型算法）', '纯 RAG 检索（归 RAG）', '纯后端/前端'],
          ['职位名：LLM 应用工程师、Agent 工程师、AI 产品研发', '关键词：LLM 应用、Agent、工作流、Function Calling、Prompt Engineering'],
          ['与 Agent 模型能力：模型训练 vs 应用实现', '与 RAG：通用应用 vs 检索增强专项', '与工程开发：AI 应用算法 vs 纯业务开发'],
        ),
        node(
          'applied-algo.rag',
          'RAG/知识问答',
          '检索增强、向量检索、知识库问答',
          ['RAG', '知识问答', '向量检索'],
          '检索增强生成、知识库、企业问答与检索系统。',
          ['向量检索、RAG 架构、文档切分/召回', '知识图谱问答、重排、评测', '企业知识库/问答产品算法'],
          ['纯搜索推荐（归搜推广）', '模型训练', '纯知识库运营/标注'],
          ['职位名：RAG 工程师、知识问答算法工程师、检索算法工程师', '关键词：RAG、向量数据库、检索、知识问答、Embedding、重排'],
          ['与 LLM/Agent 应用：RAG 专项 vs 通用应用', '与搜推广：知识检索 vs 商业搜索推荐', '与模型算法：应用检索 vs 模型训练'],
        ),
        node(
          'applied-algo.risk',
          '风控',
          '反欺诈、信用风险、内容安全与策略',
          ['风控', '反欺诈', '信用风险'],
          '金融/交易/内容/账号等风险识别与策略。',
          ['反欺诈、信用风险、团伙挖掘', '内容安全、账号安全、策略/模型', '风控系统与决策引擎'],
          ['纯合规/审计', '纯安全攻防', '通用推荐/营销'],
          ['职位名：风控算法工程师、反欺诈工程师、策略算法工程师', '关键词：风控、反欺诈、信用评分、内容安全、策略'],
          ['与数据挖掘/业务预测：风控场景 vs 通用挖掘', '与搜推广：风险决策 vs 推荐', '与内容理解：内容安全专项看主体'],
        ),
        node(
          'applied-algo.growth',
          '营销/增长/用户算法',
          '增长模型、Uplift、投放与用户分层',
          ['增长算法', 'Uplift', '营销算法'],
          '用户增长、营销投放、生命周期与权益算法。',
          ['增长模型、Uplift、投放优化', '用户分层/画像、营销策略、权益定价', '实验与因果推断'],
          ['推荐系统（归搜推广）', '纯运营/市场（非算法）', '纯广告系统'],
          ['职位名：增长算法工程师、营销算法工程师、用户算法工程师', '关键词：增长、Uplift、营销算法、用户画像、投放、因果'],
          ['与搜推广：推荐/广告系统 vs 增长策略', '与数据挖掘：业务增长场景 vs 通用分析', '与商业化：算法策略 vs 商务/解决方案'],
        ),
        node(
          'applied-algo.vertical',
          '垂直行业算法',
          '金融/医疗/工业/能源/自动驾驶等行业算法',
          ['行业算法', '医疗 AI', '工业视觉'],
          '面向金融、医疗、工业、能源、自动驾驶等垂直场景的算法。',
          ['行业专用模型/算法、时序、CV、NLP 落地', '行业数据与评测、业务指标优化', '自动驾驶感知/预测/规划（按场景）'],
          ['通用基座模型（归模型算法）', '通用搜推广（归搜推广）', '纯行业产品/运营'],
          ['职位名：医疗 AI 算法工程师、工业视觉算法工程师、自动驾驶算法工程师', '关键词：医疗 AI、工业视觉、能源预测、自动驾驶、行业模型'],
          ['与 AI for Science：科学研究 vs 行业落地', '与搜推广：行业场景 vs 通用推荐', '与具身智能：自动驾驶/机器人场景看具体任务'],
        ),
        node(
          'applied-algo.data-mining',
          '数据挖掘/业务预测',
          '业务预测、时序、因果、异常检测与数据科学',
          ['数据挖掘', '业务预测', '数据科学'],
          '用数据挖掘、统计/机器学习做业务预测与决策。',
          ['用户/业务预测、时序、因果推断', '异常检测、增长分析、数据科学', '业务指标建模与实验'],
          ['纯数据工程/BI', '推荐系统（归搜推广）', '模型训练基础设施'],
          ['职位名：数据科学家、数据挖掘工程师、业务算法工程师', '关键词：数据挖掘、预测、因果、时序、异常检测、数据科学'],
          ['与数据工程/平台：分析建模 vs 数据管道', '与增长：通用业务预测 vs 增长专项', '与风控：通用挖掘 vs 风险场景'],
        ),
        node(
          'applied-algo.content',
          '内容理解与内容生产',
          '内容审核/理解、AIGC 生产与摘要改写',
          ['内容理解', '内容审核', 'AIGC'],
          '文本/图像/视频内容的理解、审核、生成与生产。',
          ['内容分类/审核、多模态内容理解', 'AIGC 内容生产、摘要/改写、内容安全', '内容平台算法与评测'],
          ['通用多模态模型训练（归模型算法）', '内容运营（非算法）', '推荐系统（归搜推广）'],
          ['职位名：内容算法工程师、内容理解工程师、AIGC 算法工程师', '关键词：内容理解、内容审核、AIGC、摘要、多模态内容'],
          ['与多模态理解/生成：模型训练 vs 应用算法', '与风控：内容安全专项 vs 通用风控', '与搜推广：内容理解 vs 分发'],
        ),
      ],
    },
    {
      id: 'engineering',
      label: '工程开发',
      color: '#0084B4',
      children: [
        node(
          'engineering.qa',
          '测试开发/质量工程',
          '自动化测试、测试平台、质量与效能',
          ['测试开发', '质量工程', '自动化测试'],
          '测试框架、自动化、质量保障与研发效能。',
          ['自动化测试、测试平台、性能/稳定性', '质量体系、CI/CD 测试、效能工具', 'AI 产品的评测/质量工程'],
          ['纯手工测试', '纯运维', '产品/运营'],
          ['职位名：测试开发工程师、QA、质量工程师', '关键词：自动化测试、测试平台、性能测试、质量体系、CI/CD'],
          ['与云原生/SRE：研发效能 vs 稳定性运维', '与 AI 工程化：AI 产品质量 vs 训练流水线', '与工程开发：测试专项 vs 业务研发'],
        ),
        node(
          'engineering.mlops',
          'AI 工程化/MLOps',
          '训练/实验/数据流水线、模型注册与 LLMOps',
          ['MLOps', 'AI 工程化', 'LLMOps'],
          '模型训练/实验/数据/部署流水线与平台工程。',
          ['MLOps、训练流水线、实验管理、模型注册', '特征平台、数据流水线、LLMOps', '模型评测/监控工程化'],
          ['推理服务平台（归模型服务与部署平台）', '训练框架/系统（归 AI Infra）', '纯业务后端'],
          ['职位名：MLOps 工程师、AI 平台工程师、LLMOps 工程师', '关键词：MLOps、Pipeline、MLflow、实验管理、特征平台、LLMOps'],
          ['与模型服务：训练/实验 vs 在线服务', '与数据平台：模型数据流水线 vs 业务数据平台', '与 AI Infra 训练系统：平台工程 vs 框架内核'],
        ),
        node(
          'engineering.infra-software',
          '基础软件/分布式系统',
          '数据库、中间件、OS、分布式系统与基础库',
          ['基础软件', '分布式系统', '数据库'],
          '通用基础软件、分布式系统、数据库/中间件/OS 等。',
          ['分布式存储/计算、数据库内核、消息队列', 'OS/内核、基础库、编译器/运行时（通用）', '基础架构与中间件'],
          ['AI 专用系统（归 AI Infra）', '纯业务开发', '纯运维'],
          ['职位名：基础架构工程师、数据库内核工程师、分布式系统工程师', '关键词：分布式系统、数据库、内核、中间件、基础架构'],
          ['与 AI Infra：通用基础软件 vs AI 专用系统', '与云原生：基础软件 vs 云平台/运维', '与服务端：基础组件 vs 业务服务'],
        ),
        node(
          'engineering.cloud-native',
          '云原生/DevOps/SRE',
          'K8s、DevOps、可观测性与稳定性',
          ['云原生', 'DevOps', 'SRE'],
          '云原生架构、容器/K8s、CI/CD、可观测性与稳定性。',
          ['K8s、服务网格、DevOps、SRE', '可观测性、稳定性、发布/容量', '云平台工程'],
          ['AI 集群调度（归集群调度）', '纯业务开发', '纯安全'],
          ['职位名：云原生工程师、DevOps 工程师、SRE', '关键词：云原生、K8s、DevOps、SRE、可观测性、稳定性'],
          ['与集群调度：通用云原生 vs AI 集群', '与基础软件：云平台 vs 基础组件', '与 AI 工程化：通用平台 vs 模型流水线'],
        ),
        node(
          'engineering.data-platform',
          '数据工程/数据平台',
          '数仓、数据湖、ETL、实时计算与治理',
          ['数据工程', '数据平台', '数仓'],
          '数据采集/ETL/仓库/湖/平台与数据治理。',
          ['数据仓库、数据湖、ETL、实时计算', '数据治理、BI 平台、指标平台', '业务数据平台'],
          ['模型训练数据（归数据与评测）', '纯数据分析', 'AI 存储系统'],
          ['职位名：数据工程师、数仓工程师、数据平台工程师', '关键词：数据工程、数仓、数据湖、ETL、Flink、数据平台'],
          ['与 AI Infra 数据与存储：业务数据平台 vs AI 存储系统', '与数据挖掘：数据管道 vs 分析建模', '与 AI 数据评测：业务数据 vs 模型数据'],
        ),
        node(
          'engineering.frontend',
          '前端/全栈开发',
          'Web/桌面/跨端前端与全栈应用',
          ['前端', '全栈', 'Web'],
          'Web/桌面/跨端前端与全栈应用开发。',
          ['React/Vue、前端架构、全栈', '可视化、体验/性能优化', 'Web 产品研发'],
          ['客户端原生（归客户端）', '纯后端', '设计/产品'],
          ['职位名：前端工程师、全栈工程师、Web 开发', '关键词：前端、React、Vue、全栈、Web、可视化'],
          ['与客户端：Web/桌面 vs 原生客户端', '与服务端：前端 vs 后端', '与 AI 应用：前端实现 vs 算法应用'],
        ),
        node(
          'engineering.backend',
          '服务端开发',
          '后端服务、API、微服务与高并发架构',
          ['后端', '服务端', '微服务'],
          '后端服务、API、业务系统与高并发架构。',
          ['Java/Go/Python 后端、微服务、API', '高并发、业务架构、存储/缓存使用', '业务系统研发'],
          ['基础软件/中间件（归基础软件）', '纯前端', 'AI 平台/系统（看产出）'],
          ['职位名：后端工程师、服务端开发、Java/Go 工程师', '关键词：后端、服务端、微服务、高并发、API'],
          ['与基础软件：业务服务 vs 基础组件', '与云原生：业务开发 vs 平台/运维', '与 AI 工程化：业务后端 vs 模型流水线'],
        ),
        node(
          'engineering.client-dev',
          '客户端/端侧开发',
          'iOS/Android/桌面/车机与端侧 AI 工程',
          ['客户端', '端侧 AI', 'iOS'],
          'iOS/Android/桌面/车机等客户端与端侧 AI 工程。',
          ['客户端架构、原生/跨端开发、性能优化', '端侧模型/推理部署、ONNX/TFLite', '车机/桌面客户端'],
          ['纯前端 Web（归前端）', '服务端', '模型训练'],
          ['职位名：iOS/Android 工程师、客户端工程师、端侧 AI 工程师', '关键词：iOS、Android、客户端、端侧 AI、ONNX、推理部署'],
          ['与前端：原生/跨端客户端 vs Web', '与 AI Infra 推理：端侧部署 vs 云端推理引擎', '与工程开发其他：客户端专项'],
        ),
      ],
    },
    {
      id: 'product-ops',
      label: '产运',
      color: '#FF7A00',
      children: [
        node(
          'product-ops.product-ops',
          '产品/运营/交付',
          '产品规划、运营、客户交付与实施',
          ['产品经理', '运营', '交付'],
          '产品规划、用户/内容/业务运营、客户交付与实施。',
          ['产品经理、产品规划/设计', '用户/内容/业务运营、增长运营', '客户交付、实施、项目管理'],
          ['纯销售/商务（归商业化）', '纯研发', '纯市场品牌'],
          ['职位名：产品经理、运营、交付经理、实施顾问、项目经理', '关键词：产品经理、运营、交付、实施、项目管理'],
          ['与商业化：交付实施 vs 商务/解决方案销售', '与工程开发：产品/运营 vs 研发', '与高阶管理：执行岗 vs 综合管理'],
        ),
      ],
    },
    {
      id: 'commercial',
      label: '商业化',
      color: '#D97706',
      children: [
        node(
          'commercial.solutions',
          '商业化/解决方案',
          '解决方案、售前、商务拓展与商业化策略',
          ['解决方案', '售前', '商业化'],
          '商业化策略、解决方案设计、售前与商务拓展。',
          ['解决方案架构、售前、商务拓展', '定价/商业化策略、合作伙伴', '行业解决方案'],
          ['纯交付/运营（归产运）', '纯销售执行（看级别）', '纯研发'],
          ['职位名：解决方案架构师、售前工程师、商业化经理、BD', '关键词：解决方案、售前、商业化、BD、商务'],
          ['与产运：交付实施 vs 售前/商务', '与高阶管理：专业岗 vs 综合管理', '与工程开发：方案设计 vs 研发实现'],
        ),
      ],
    },
    {
      id: 'other',
      label: '其他',
      color: '#536471',
      children: [
        node(
          'other.management',
          '高阶管理',
          '高管/业务负责人/技术负责人等综合管理岗',
          ['高管', 'VP', '负责人'],
          '高管、业务负责人、技术负责人等管理岗，难以归入具体方向。',
          ['CEO/CTO/VP/总监/合伙人', '业务/技术负责人、综合管理', '跨方向管理'],
          ['一线技术/产品/运营（按实际方向归）', '纯职能管理（人力/财务/法务等按职能）', '具体专业岗'],
          ['职位名：CEO、CTO、VP、总监、合伙人、负责人', '关键词：高管、VP、CTO、合伙人、负责人'],
          ['管理岗但有明确技术方向时，优先按方向标签；本标签用于综合管理', '与产运：产品/运营执行 vs 综合管理', '与商业化：商务专业岗 vs 综合管理'],
        ),
      ],
    },
  ],
}

export function taxonomyDomains(taxonomy = DEFAULT_TAXONOMY) {
  return Array.isArray(taxonomy && taxonomy.domains) ? taxonomy.domains : []
}

export function flattenTaxonomy(taxonomy = DEFAULT_TAXONOMY) {
  const result = []
  for (const domain of taxonomyDomains(taxonomy)) {
    const children = Array.isArray(domain.children) ? domain.children : []
    for (const child of children) {
      result.push({ domain, node: child })
    }
  }
  return result
}

export function taxonomyNodeMap(taxonomy = DEFAULT_TAXONOMY) {
  const map = new Map()
  for (const { domain, node } of flattenTaxonomy(taxonomy)) {
    map.set(node.id, { node, domain })
  }
  return map
}

export function taxonomyCatalog(taxonomy = DEFAULT_TAXONOMY, { mode = 'compact', domains = [] } = {}) {
  const allowed = new Set(domains.map((entry) => (typeof entry === 'string' ? entry : entry.id)))
  const lines = ['方向标签目录（只能使用下列节点 id）：']
  for (const domain of taxonomyDomains(taxonomy)) {
    lines.push('', `## 领域：${domain.label}（${domain.id}）`)
    const deep = mode === 'deep' && (allowed.size === 0 || allowed.has(domain.id))
    for (const child of Array.isArray(domain.children) ? domain.children : []) {
      const head = `- ${child.label}（id: ${child.id}）`
      if (!deep) {
        lines.push(`${head}：${child.summary || ''}${child.aliases && child.aliases.length ? `；别名：${child.aliases.join('、')}` : ''}`)
        continue
      }
      lines.push(`${head}${child.aliases && child.aliases.length ? `；别名：${child.aliases.join('、')}` : ''}`)
      if (child.summary) lines.push(`  摘要：${child.summary}`)
      if (child.definition) lines.push(...String(child.definition).split('\n').map((line) => `  ${line}`))
    }
  }
  return lines.join('\n')
}

export function taxonomySearchText(taxonomy, ids) {
  const map = taxonomyNodeMap(taxonomy)
  return (Array.isArray(ids) ? ids : [])
    .map((id) => {
      const found = map.get(typeof id === 'string' ? id : id && id.id)
      return found ? `${found.domain.label} ${found.node.label}` : ''
    })
    .filter(Boolean)
    .join('、')
}

export function candidateDomains(taxonomy, text, limit = 2) {
  const haystack = String(text || '').toLowerCase()
  if (!haystack.trim()) return []
  const scored = []
  for (const domain of taxonomyDomains(taxonomy)) {
    let score = 0
    const terms = [domain.label, ...(Array.isArray(domain.aliases) ? domain.aliases : [])]
    for (const term of terms) if (term && haystack.includes(String(term).toLowerCase())) score += 3
    for (const child of Array.isArray(domain.children) ? domain.children : []) {
      const childTerms = [child.label, ...(Array.isArray(child.aliases) ? child.aliases : [])]
      for (const term of childTerms) if (term && haystack.includes(String(term).toLowerCase())) score += 1
    }
    if (score > 0) scored.push({ domain, score })
  }
  scored.sort((left, right) => right.score - left.score)
  return scored.slice(0, Math.max(1, limit)).map((entry) => entry.domain)
}

export function normalizeTagOutput(payload, taxonomy = DEFAULT_TAXONOMY) {
  const map = taxonomyNodeMap(taxonomy)
  const domains = taxonomyDomains(taxonomy)
  const rawDomain = payload && (payload.domain || payload.domainId || '')
  let domain = domains.find((entry) => entry.id === rawDomain || entry.label === rawDomain) || null
  const raw = payload && Array.isArray(payload.tags) ? payload.tags : []
  const tags = []
  const warnings = []
  for (const item of raw.slice(0, 8)) {
    const id = typeof item === 'string' ? item : item && (item.id || item.tag)
    const label = typeof item === 'object' && item ? item.label : ''
    let found = id ? map.get(String(id)) : null
    if (!found && label) {
      for (const entry of map.values()) if (entry.node.label === label) found = entry
    }
    if (!found) {
      warnings.push(`忽略了未知标签：${id || label || '(空)'}`)
      continue
    }
    if (!domain) domain = found.domain
    const confidence = typeof item === 'object' && Number.isFinite(Number(item.confidence)) ? Number(item.confidence) : 0.75
    tags.push({
      id: found.node.id,
      label: found.node.label,
      confidence: Math.max(0, Math.min(1, confidence)),
      evidence: typeof item === 'object' && item.evidence ? String(item.evidence).slice(0, 300) : '',
    })
  }
  const deduped = []
  for (const tag of tags) if (!deduped.some((entry) => entry.id === tag.id)) deduped.push(tag)
  if (!domain && deduped.length) {
    const found = map.get(deduped[0].id)
    domain = found ? found.domain : null
  }
  if (!domain) return { domain: '', domainLabel: '', tags: [], warnings }
  return {
    domain: domain.id,
    domainLabel: domain.label,
    tags: deduped.slice(0, 3),
    warnings,
  }
}

export function validateTaxonomy(taxonomy) {
  const errors = []
  const domains = taxonomyDomains(taxonomy)
  const ids = new Set()
  if (!domains.length) errors.push('标签体系至少要有一个领域')
  for (const domain of domains) {
    if (!domain.id || !domain.label) errors.push('标签领域需要 id 和 label')
    if (domain.id && ids.has(domain.id)) errors.push(`标签 id 重复：${domain.id}`)
    if (domain.id) ids.add(domain.id)
    if (domain.color && !/^#[0-9a-f]{6}$/i.test(String(domain.color))) errors.push(`领域 ${domain.id} 的颜色必须是 #RRGGBB`)
    for (const child of Array.isArray(domain.children) ? domain.children : []) {
      if (!child.id || !child.label) errors.push(`领域 ${domain.id} 下存在缺少 id/label 的方向`)
      if (child.id && ids.has(child.id)) errors.push(`标签 id 重复：${child.id}`)
      if (child.id) ids.add(child.id)
      if (!child.summary) errors.push(`方向 ${child.label || child.id} 缺少一句话摘要`)
      if (!child.definition) errors.push(`方向 ${child.label || child.id} 缺少完整定义`)
    }
  }
  return errors
}

export function emptyTaxonomyValue(value) {
  return value === undefined || value === null || (Array.isArray(value) && value.length === 0)
}
