/* 巡检智控平台 · 工业制造与工厂园区共享演示数据 */
window.PORTAL_DATA = (function () {
  const sites = [
    {
      id: 'plant-1',
      name: '智造一号工厂园区（华东基地）',
      shortName: '智造一号工厂园区',
      area: '86,400 m²',
      workshops: '6 大生产区 / 186 巡检点位',
      weather: '多云 16°C · 湿度 48%',
      safetyGrade: '关注（2 项待复核）',
      safetyLevel: 'warning',
      kpis: {
        robotsOnline: 5,
        robotsTotal: 6,
        robotsPatrolling: 3,
        robotsCharging: 1,
        robotsAlert: 1,
        patrolRate: 96.4,
        roundsDone: 27,
        roundsPlanned: 28,
        pointsCovered: 186,
        pendingAlerts: 2,
        urgentAlerts: 1,
        mttrSeconds: 18,
        manHoursSaved: 412,
        nightCoverage: '100%',
        hazardsPrevented: 38,
        autoClosureRate: 92.1,
        mileageKm: 186.4
      }
    },
    {
      id: 'plant-2',
      name: '二期动力与仓储厂区',
      shortName: '二期动力仓储厂区',
      area: '42,000 m²',
      workshops: '3 大库房与变电站 / 92 巡检点位',
      weather: '晴 17°C · 湿度 44%',
      safetyGrade: '运行平稳（零待办）',
      safetyLevel: 'success',
      kpis: {
        robotsOnline: 3,
        robotsTotal: 3,
        robotsPatrolling: 2,
        robotsCharging: 1,
        robotsAlert: 0,
        patrolRate: 100.0,
        roundsDone: 16,
        roundsPlanned: 16,
        pointsCovered: 92,
        pendingAlerts: 0,
        urgentAlerts: 0,
        mttrSeconds: 14,
        manHoursSaved: 218,
        nightCoverage: '100%',
        hazardsPrevented: 19,
        autoClosureRate: 96.5,
        mileageKm: 98.2
      }
    }
  ];

  const zones = [
    { id: 'Z01', code: 'A1', name: '1# 总装车间', type: '洁净装配产线', area: '18,200 m²', floors: '2 层', height: 14.5, points: 42, status: 'normal', riskScore: 22, lastPatrol: '16:18', tempMax: '41.2°C', x: 18, y: 24, w: 26, h: 28, color: '#2563EB' },
    { id: 'Z02', code: 'A2', name: '2# 冲压与焊装车间', type: '重型制造车间', area: '16,800 m²', floors: '1 层高跨', height: 18.0, points: 36, status: 'warning', riskScore: 68, lastPatrol: '16:25', tempMax: '58.4°C', x: 50, y: 20, w: 26, h: 26, color: '#D97706' },
    { id: 'Z03', code: 'P1', name: '110kV 高压配电室', type: '核心动力保障区', area: '3,400 m²', floors: '2 层', height: 10.5, points: 28, status: 'danger', riskScore: 89, lastPatrol: '16:29', tempMax: '84.6°C', x: 80, y: 22, w: 14, h: 24, color: '#DC2626' },
    { id: 'Z04', code: 'W1', name: '成品立体仓与装卸区', type: '自动化仓储物流', area: '22,500 m²', floors: '1 层高架', height: 16.0, points: 38, status: 'warning', riskScore: 54, lastPatrol: '16:21', tempMax: '32.1°C', x: 18, y: 62, w: 30, h: 26, color: '#0EA5E9' },
    { id: 'Z05', code: 'H1', name: '危化品与辅料库房', type: '防爆重点管控区', area: '6,200 m²', floors: '1 层', height: 9.0, points: 24, status: 'normal', riskScore: 31, lastPatrol: '16:12', tempMax: '27.8°C', x: 54, y: 64, w: 20, h: 22, color: '#7C3AED' },
    { id: 'Z06', code: 'G1', name: '厂区中央主干道与消防环道', type: '物流通道/消防通道', area: '19,300 m²', floors: '室外通道', height: 0, points: 18, status: 'warning', riskScore: 61, lastPatrol: '16:27', tempMax: '21.5°C', x: 12, y: 51, w: 82, h: 9, color: '#0F766E' }
  ];

  const robots = [
    {
      id: 'D2-01',
      name: 'D2 Max-01（动力巡检犬）',
      shortName: 'D2 Max-01',
      model: 'AGIBOT D2 Max + DH 巡逻组件',
      status: 'patrolling',
      statusText: '巡检中',
      battery: 82,
      signal: '5G 满格 (-54dBm)',
      zoneId: 'Z03',
      zoneName: '110kV 高压配电室',
      checkpoint: '#3 高压配电柜主母排',
      taskName: '高压配电室红外测温专巡',
      taskProgress: 74,
      speed: '0.8 m/s',
      thermalPeak: '84.6°C',
      x: 84,
      y: 35,
      sceneType: 'thermal',
      aiTag: '红外测温超限 84.6°C'
    },
    {
      id: 'D2-02',
      name: 'D2 Max-02（通道安防犬）',
      shortName: 'D2 Max-02',
      model: 'AGIBOT D2 Max + DH 巡逻组件',
      status: 'patrolling',
      statusText: '应急核查中',
      battery: 68,
      signal: 'Wi-Fi 6 (-61dBm)',
      zoneId: 'Z06',
      zoneName: '厂区中央主干道',
      checkpoint: '主干道 B3 装卸口',
      taskName: '主干道叉车占道应急核查',
      taskProgress: 58,
      speed: '1.1 m/s',
      thermalPeak: '34.2°C',
      x: 42,
      y: 55,
      sceneType: 'forklift',
      aiTag: '电动叉车占用主干道'
    },
    {
      id: 'D2-03',
      name: 'D2 Max-03（车间EHS犬）',
      shortName: 'D2 Max-03',
      model: 'AGIBOT D2 Max + DH 巡逻组件',
      status: 'patrolling',
      statusText: '巡检中',
      battery: 76,
      signal: 'Wi-Fi 6 (-58dBm)',
      zoneId: 'Z02',
      zoneName: '2# 冲压与焊装车间',
      checkpoint: '焊装线东侧 07 号工位',
      taskName: '生产车间人员防护例行巡查',
      taskProgress: 65,
      speed: '0.7 m/s',
      thermalPeak: '46.8°C',
      x: 62,
      y: 33,
      sceneType: 'helmet',
      aiTag: '安全帽/反光衣实时检测中'
    },
    {
      id: 'D2-04',
      name: 'D2 Max-04（仓储夜巡犬）',
      shortName: 'D2 Max-04',
      model: 'AGIBOT D2 Max + DH 巡逻组件',
      status: 'patrolling',
      statusText: '巡检中',
      battery: 91,
      signal: '5G 满格 (-52dBm)',
      zoneId: 'Z04',
      zoneName: '成品立体仓与装卸区',
      checkpoint: '3 号卷帘门与表计位',
      taskName: '仓储卷帘门与设备表计巡检',
      taskProgress: 86,
      speed: '0.9 m/s',
      thermalPeak: '29.4°C',
      x: 31,
      y: 74,
      sceneType: 'gauge',
      aiTag: '数字表计 0.62 MPa · 卷帘门闭合'
    },
    {
      id: 'D2-05',
      name: 'D2 Max-05（机动备勤犬）',
      shortName: 'D2 Max-05',
      model: 'AGIBOT D2 Max + DH 巡逻组件',
      status: 'charging',
      statusText: '自动充电中',
      battery: 94,
      signal: 'Wi-Fi 6 (-50dBm)',
      zoneId: 'Z01',
      zoneName: '1# 总装车间充电坞',
      checkpoint: '2 号自动充电桩',
      taskName: '待命（18:00 接替夜班周界巡逻）',
      taskProgress: 100,
      speed: '0.0 m/s',
      thermalPeak: '28.0°C',
      x: 24,
      y: 38,
      sceneType: 'standby',
      aiTag: '充电桩对接正常 · 随时可调度'
    },
    {
      id: 'D2-06',
      name: 'D2 Max-06（危化周界犬）',
      shortName: 'D2 Max-06',
      model: 'AGIBOT D2 Max + DH 巡逻组件',
      status: 'offline',
      statusText: '通信告警',
      battery: 38,
      signal: '离线 (12分钟)',
      zoneId: 'Z05',
      zoneName: '危化品库房西侧',
      checkpoint: '西侧防爆门外 15m',
      taskName: '危化库房周界巡检（已暂停）',
      taskProgress: 41,
      speed: '0.0 m/s',
      thermalPeak: '--',
      x: 66,
      y: 76,
      sceneType: 'offline',
      aiTag: '无线回传信号中断 · 已派运维工单'
    }
  ];

  const defaultAlerts = [
    {
      id: 'AL-20261227-01',
      level: 'urgent',
      levelLabel: '紧急 L3',
      category: '设备状态与测温',
      algorithm: '红外热成像测温',
      title: '110kV 配电室 #3 柜母排接头超温（84.6°C）',
      desc: '红外双光镜头检测到 #3 高压柜 A 相母排接头最高温 84.6°C，超出预警阈值（75.0°C）9.6°C，存在过热隐患。',
      zoneId: 'Z03',
      zoneName: '110kV 高压配电室',
      pointName: 'P1-08 #3 高压配电柜',
      robotId: 'D2-01',
      robotName: 'D2 Max-01',
      time: '16:28:14',
      confidence: '98.4%',
      reading: '84.6°C（阈值 ≤ 75.0°C）',
      status: 'pending',
      statusLabel: '待人工复核',
      sceneType: 'thermal',
      hasDualSpectrum: true,
      linkage: [
        { name: '推送飞书「设备动力值班群」', status: 'success', time: '16:28:15' },
        { name: '触发中控室声光告警提示', status: 'success', time: '16:28:15' },
        { name: '指令 D2 Max-01 30倍变焦停留复拍', status: 'success', time: '16:28:18' }
      ],
      timeline: [
        { time: '16:28:14', text: 'D2 Max-01 端侧 AI 识别红外热点超限（84.6°C）', done: true },
        { time: '16:28:15', text: '自动联动：推送飞书值班群 + 开启声光提醒', done: true },
        { time: '16:28:18', text: '自动采集可见光 + 红外双光特写证据图', done: true },
        { time: '等待中', text: '待值守员确认正报并通知电气班组停机检修', done: false }
      ]
    },
    {
      id: 'AL-20261227-02',
      level: 'warning',
      levelLabel: '警告 L2',
      category: '通道与秩序治理',
      algorithm: '电动叉车占用主干道',
      title: '厂区中央主干道 B3 装卸口叉车违停占道',
      desc: '检测到 1 台黄色电动叉车在消防与物流主干道停放超过 3 分钟，已自动语音广播劝离并调派 D2 Max-02 前往复核。',
      zoneId: 'Z06',
      zoneName: '厂区中央主干道与消防环道',
      pointName: 'G1-04 主干道 B3 口',
      robotId: 'D2-02',
      robotName: 'D2 Max-02',
      time: '16:23:40',
      confidence: '96.2%',
      reading: '占道持续 03分42秒',
      status: 'pending',
      statusLabel: '待人工复核',
      sceneType: 'forklift',
      hasDualSpectrum: false,
      linkage: [
        { name: '机器狗现场预置语音播报劝离', status: 'success', time: '16:23:41' },
        { name: '推送物流班长飞书通知', status: 'success', time: '16:23:42' },
        { name: '5分钟后自动复查通道清空状态', status: 'running', time: '执行中' }
      ],
      timeline: [
        { time: '16:23:40', text: 'D2 Max-02 巡逻主干道抓拍到电动叉车占道', done: true },
        { time: '16:23:41', text: '自动播报预置语音：「主干道禁止停放车辆，请立即驶离」', done: true },
        { time: '16:23:42', text: '同步物流仓储主管并开启定时复查', done: true },
        { time: '等待中', text: '待复核是否已驶离并归档', done: false }
      ]
    },
    {
      id: 'AL-20261227-03',
      level: 'warning',
      levelLabel: '警告 L2',
      category: '人员安全防护',
      algorithm: '未佩戴安全帽 / 未穿反光衣',
      title: '2# 冲压车间东侧过道作业人员未戴安全帽',
      desc: '抓拍到 1 名进入冲压线区域的作业人员未规范佩戴安全帽，机器狗现场语音提醒后人员已当场整改佩戴。',
      zoneId: 'Z02',
      zoneName: '2# 冲压与焊装车间',
      pointName: 'A2-07 焊装东侧通道',
      robotId: 'D2-03',
      robotName: 'D2 Max-03',
      time: '15:46:12',
      confidence: '95.1%',
      reading: '合规提醒后已整改',
      status: 'confirmed',
      statusLabel: '正报已闭环',
      sceneType: 'helmet',
      hasDualSpectrum: false,
      linkage: [
        { name: '现场语音提醒规范佩戴安全帽', status: 'success', time: '15:46:13' },
        { name: '记录 EHS 合规台账并通知班组长', status: 'success', time: '15:46:14' }
      ],
      timeline: [
        { time: '15:46:12', text: 'D2 Max-03 识别作业人员未佩戴安全帽', done: true },
        { time: '15:46:13', text: '自动语音提醒，现场人员 25 秒内佩戴完成', done: true },
        { time: '15:49:02', text: '值守员复核确认正报，已纳入车间 EHS 日报', done: true }
      ]
    },
    {
      id: 'AL-20261227-04',
      level: 'info',
      levelLabel: '设备本体',
      category: '设备运维告警',
      algorithm: '终端链路监测',
      title: 'D2 Max-06 在危化品库房西侧通信中断',
      desc: '终端心跳超时 12 分钟，最后定位坐标位于危化品库房西侧防爆门外 15m，系统已自动暂停该车任务并派发运维单。',
      zoneId: 'Z05',
      zoneName: '危化品与辅料库房',
      pointName: 'H1-02 西侧防爆门',
      robotId: 'D2-06',
      robotName: 'D2 Max-06',
      time: '16:15:08',
      confidence: '100%',
      reading: '剩余电量 38%',
      status: 'confirmed',
      statusLabel: '已派运维处理',
      sceneType: 'offline',
      hasDualSpectrum: false,
      linkage: [
        { name: '自动通知现场运维工程师', status: 'success', time: '16:15:10' },
        { name: '自动触发备勤犬 D2 Max-05 接管下轮巡检', status: 'success', time: '16:15:12' }
      ],
      timeline: [
        { time: '16:15:08', text: 'D2 Max-06 无线回传信号中断', done: true },
        { time: '16:15:12', text: '平台自动调度备勤机器狗接管后续班次', done: true }
      ]
    }
  ];

  const tasks = [
    { id: 'TK-01', name: '高压配电室红外测温专巡', type: '定时巡检', robotId: 'D2-01', robotName: 'D2 Max-01', zoneName: '110kV 高压配电室', progress: 74, donePoints: 21, totalPoints: 28, eta: '剩余 06 分钟', status: 'running', alertCount: 1 },
    { id: 'TK-02', name: '主干道叉车占道应急核查', type: '自动应急联动', robotId: 'D2-02', robotName: 'D2 Max-02', zoneName: '厂区中央主干道', progress: 58, donePoints: 2, totalPoints: 3, eta: '剩余 02 分钟', status: 'urgent', alertCount: 1 },
    { id: 'TK-03', name: '2# 车间人员防护 EHS 巡查', type: '定时巡检', robotId: 'D2-03', robotName: 'D2 Max-03', zoneName: '2# 冲压与焊装车间', progress: 65, donePoints: 23, totalPoints: 36, eta: '剩余 11 分钟', status: 'running', alertCount: 1 },
    { id: 'TK-04', name: '成品立体仓表计与卷帘门巡检', type: '定时巡检', robotId: 'D2-04', robotName: 'D2 Max-04', zoneName: '成品立体仓与装卸区', progress: 86, donePoints: 33, totalPoints: 38, eta: '剩余 04 分钟', status: 'running', alertCount: 0 }
  ];

  const scenarios = [
    {
      id: 'ehs',
      name: '工厂 EHS 人员防护合规巡查',
      shortName: '人员防护合规',
      badge: 'EHS 安全刚需',
      color: '#2563EB',
      bg: '#EFF6FF',
      enabled: true,
      painPoint: '人工抽查频次低、夜班与高温车间监管盲区大，劳保穿戴违规难留证。',
      algorithms: ['人体检测', '未戴安全帽', '未穿工作服', '未穿反光衣', '防尘面具识别'],
      linkageSummary: '端侧秒级抓拍 → 现场语音提醒 → 自动记入车间 EHS 日报',
      todayChecks: 428,
      todayAnomalies: 1,
      monthAnomalies: 14,
      complianceRate: 98.6,
      closureRate: 100,
      routesCount: 4,
      pointsCount: 64
    },
    {
      id: 'equipment',
      name: '配电室与产线设备状态巡检',
      shortName: '设备状态与测温',
      badge: '预测性维护',
      color: '#DC2626',
      bg: '#FEF2F2',
      enabled: true,
      painPoint: '高压配电柜、电机轴承人工手持测温风险高、读数靠手抄易漏检。',
      algorithms: ['红外测温 (±2°C)', '数字表计读数', '设备三色灯状态', '卷帘门开关状态'],
      linkageSummary: '超温自动 30x 变焦复拍 → 推飞书动力群 → 生成温升趋势曲线',
      todayChecks: 312,
      todayAnomalies: 1,
      monthAnomalies: 8,
      complianceRate: 97.4,
      closureRate: 95.0,
      routesCount: 5,
      pointsCount: 72
    },
    {
      id: 'channel',
      name: '主干道与消防通道秩序治理',
      shortName: '通道与秩序治理',
      badge: '物流与消防',
      color: '#D97706',
      bg: '#FFFBEB',
      enabled: true,
      painPoint: '电动叉车、装卸货车频繁占用厂区主干道与消防通道，人工巡查反复扯皮。',
      algorithms: ['电动叉车占用主干道', '消防车道违停', '厂区车辆车牌识别'],
      linkageSummary: '抓拍占道取证 → 现场语音循环劝离 → 5分钟后自动复查闭环',
      todayChecks: 196,
      todayAnomalies: 1,
      monthAnomalies: 11,
      complianceRate: 94.8,
      closureRate: 91.2,
      routesCount: 3,
      pointsCount: 28
    },
    {
      id: 'fire',
      name: '消防烟火与违规抽烟防控',
      shortName: '烟火与禁烟防控',
      badge: '高危防爆必选',
      color: '#7C3AED',
      bg: '#F5F3FF',
      enabled: true,
      painPoint: '危化品库房、包材仓、车间死角违规抽烟或早期阴燃难以被固定监控覆盖。',
      algorithms: ['明火识别', '烟雾扩散识别', '人员抽烟行为识别', '热成像高温点预警'],
      linkageSummary: 'L3 最高级声光告警 → 自动调度最近机器狗抵近核查 → 直达安保负责人',
      todayChecks: 540,
      todayAnomalies: 0,
      monthAnomalies: 5,
      complianceRate: 100.0,
      closureRate: 100,
      routesCount: 4,
      pointsCount: 52
    },
    {
      id: 'night',
      name: '厂区周界与夜间无人安防巡逻',
      shortName: '夜间无人值守',
      badge: '降本增效',
      color: '#0F766E',
      bg: '#F0FDFA',
      enabled: true,
      painPoint: '夜班保安招工难、易脱岗漏巡；恶劣天气室外巡逻人工效率低。',
      algorithms: ['夜间红外人体入侵', '重点库房门禁闭合检测', '自动回充断点续巡'],
      linkageSummary: '定时自主出舱巡逻 → 异常入侵喊话震慑 → 天亮自动生成夜巡报告',
      todayChecks: 264,
      todayAnomalies: 0,
      monthAnomalies: 3,
      complianceRate: 99.6,
      closureRate: 100,
      routesCount: 3,
      pointsCount: 46
    }
  ];

  const weeklyTrend = [
    { label: '12-21', ehs: 4, channel: 3, equipment: 2, fire: 1, rate: 93.2 },
    { label: '12-22', ehs: 3, channel: 2, equipment: 2, fire: 0, rate: 94.8 },
    { label: '12-23', ehs: 3, channel: 3, equipment: 1, fire: 1, rate: 95.1 },
    { label: '12-24', ehs: 2, channel: 2, equipment: 1, fire: 0, rate: 96.4 },
    { label: '12-25', ehs: 2, channel: 1, equipment: 1, fire: 0, rate: 97.2 },
    { label: '12-26', ehs: 1, channel: 2, equipment: 0, fire: 0, rate: 97.9 },
    { label: '今日',  ehs: 1, channel: 1, equipment: 1, fire: 0, rate: 98.1 }
  ];

  const thermalSeries = {
    cabinet3: {
      name: '#3 高压配电柜 A 相母排接头',
      zone: '110kV 高压配电室',
      threshold: 75,
      unit: '°C',
      points: [
        { d: '12-18', v: 58.2 }, { d: '12-19', v: 59.4 }, { d: '12-20', v: 60.1 },
        { d: '12-21', v: 62.5 }, { d: '12-22', v: 64.0 }, { d: '12-23', v: 66.8 },
        { d: '12-24', v: 69.2 }, { d: '12-25', v: 72.1 }, { d: '12-26', v: 76.4 },
        { d: '今日',  v: 84.6 }
      ],
      insight: '近 5 日呈持续爬升趋势，今日突破 75°C 预警线至 84.6°C，建议安排夜间检修窗口紧固母排螺栓。'
    },
    compressor2: {
      name: '2# 螺杆空压机驱动端轴承',
      zone: '2# 冲压与焊装车间',
      threshold: 70,
      unit: '°C',
      points: [
        { d: '12-18', v: 51.0 }, { d: '12-19', v: 52.3 }, { d: '12-20', v: 51.8 },
        { d: '12-21', v: 53.2 }, { d: '12-22', v: 54.1 }, { d: '12-23', v: 53.6 },
        { d: '12-24', v: 55.0 }, { d: '12-25', v: 56.2 }, { d: '12-26', v: 57.5 },
        { d: '今日',  v: 58.4 }
      ],
      insight: '温度处于安全区间（≤ 70°C），较上周微升 4.2°C，机器狗将保持每 2 小时自动跟踪巡测。'
    },
    pump1: {
      name: '冲压线 1# 液压泵站油箱',
      zone: '2# 冲压与焊装车间',
      threshold: 65,
      unit: '°C',
      points: [
        { d: '12-18', v: 46.5 }, { d: '12-19', v: 47.0 }, { d: '12-20', v: 46.8 },
        { d: '12-21', v: 47.4 }, { d: '12-22', v: 46.9 }, { d: '12-23', v: 47.8 },
        { d: '12-24', v: 48.1 }, { d: '12-25', v: 47.5 }, { d: '12-26', v: 48.0 },
        { d: '今日',  v: 47.6 }
      ],
      insight: '运行极其平稳，温度波动在 ±1.5°C 正常范围内。'
    }
  };

  const presetVoices = [
    '【通道劝离】厂区主干道与消防通道禁止停放叉车及车辆，请立即驶离！',
    '【安全帽提醒】您已进入生产作业区域，请立即规范佩戴安全帽与反光衣。',
    '【高压警示】前方为 110kV 高压配电重地，非授权人员请勿靠近停留。',
    '【禁烟警示】厂区及库房全面禁止吸烟，请立即熄灭火源配合安全管理。',
    '【夜间安防】您好，巡检机器人正在执行夜间安防巡逻，请出示工作证件。'
  ];

  // 持久化少量演示交互状态（如审核告警、切换园区）
  const STORAGE_KEY = 'baseline_portal_demo_state_v1';
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        siteId: saved.siteId || 'plant-1',
        alertStatuses: saved.alertStatuses || {},
        scenarioEnabled: saved.scenarioEnabled || {}
      };
    } catch {
      return { siteId: 'plant-1', alertStatuses: {}, scenarioEnabled: {} };
    }
  }
  function saveState(patch) {
    const curr = loadState();
    const next = {
      siteId: patch.siteId ?? curr.siteId,
      alertStatuses: { ...curr.alertStatuses, ...(patch.alertStatuses || {}) },
      scenarioEnabled: { ...curr.scenarioEnabled, ...(patch.scenarioEnabled || {}) }
    };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
    return next;
  }

  function getAlerts() {
    const st = loadState();
    return defaultAlerts.map(a => {
      const override = st.alertStatuses[a.id];
      if (!override) return { ...a };
      return {
        ...a,
        status: override.status,
        statusLabel: override.statusLabel,
        note: override.note || a.note
      };
    });
  }

  function getScenarios() {
    const st = loadState();
    return scenarios.map(s => ({
      ...s,
      enabled: st.scenarioEnabled[s.id] !== undefined ? st.scenarioEnabled[s.id] : s.enabled
    }));
  }

  return {
    sites,
    zones,
    robots,
    tasks,
    weeklyTrend,
    thermalSeries,
    presetVoices,
    loadState,
    saveState,
    getAlerts,
    getScenarios
  };
})();
