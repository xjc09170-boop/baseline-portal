/* 巡检智控平台 · 通用智能制造工厂（四足机器狗巡逻巡检系统）共享数据模型
 * 术语严格对齐基线平台配置中心：
 * - 告警级别：紧急 / 警告 / 提示
 * - 复核状态：待复核 -> 正报 / 误报
 * - 告警来源：AI 告警 / 设备告警（正常点位识别读数归属执行记录回溯）
 */
window.PORTAL_DATA = (function () {
  const sites = [
    {
      id: 'plant-1',
      name: '智造一号工厂园区（华东基地）',
      shortName: '智造一号工厂园区',
      area: '86,400 m²',
      workshops: '6 大生产区 / 186 巡检点位',
      weather: '多云 16°C · 湿度 48%',
      kpis: {pointsCovered:186}
    },
    {
      id: 'plant-2',
      name: '二期动力与仓储厂区',
      shortName: '二期动力仓储厂区',
      area: '42,000 m²',
      workshops: '3 大库房与变电站 / 92 巡检点位',
      weather: '晴 17°C · 湿度 44%',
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
        mttrSeconds: 14,
        runHours30d: 218,
        nightCoverage: '100%',
        hazardsPrevented: 19,
        positiveRate: 97.5,
        autoClosureRate: 96.5,
        mileageKm: 98.2
      }
    }
  ];

  // 6 大工厂生产区（含 3D 外景几何 + 车间内部下钻布局 + 2D 小地图相对坐标 mx/my/mw/mh）
  const zones = [
    {
      id: 'Z01', code: 'A1', name: '1# 总装车间', type: '洁净装配产线',
      area: '18,200 m²', floors: '2 层', height: 14.5, points: 42,
      status: 'normal', riskScore: 24, lastPatrol: '16:18', tempMax: '41.2°C',
      focusAlgos: ['安全帽/工装', '设备三色灯', '数字表计'],
      bx: -68, bz: -34, bw: 56, bd: 36, bh: 16, color: 0x1B4D7A,
      mx: 6, my: 10, mw: 28, mh: 34,
      interior: {
        desc: '总装 A/B 双产线 · 机器狗沿中央巡检通道对三色灯、表计与作业防护进行例行巡检',
        equipment: [
          { label: '总装 A 线工位 01-06', x: -32, z: -18, w: 48, d: 10, h: 6, color: 0x1E6091, status: 'normal', reading: '三色灯：绿灯运行' },
          { label: '总装 B 线工位 07-12', x: -32, z: 16, w: 48, d: 10, h: 6, color: 0x1E6091, status: 'normal', reading: '三色灯：绿灯运行' },
          { label: '压缩空气表计站', x: 34, z: -16, w: 16, d: 12, h: 8, color: 0x0E7490, status: 'normal', reading: '气压 0.62 MPa（正常）' },
          { label: '2 号自动充电坞', x: 34, z: 18, w: 14, d: 10, h: 5, color: 0x047857, status: 'normal', reading: 'D2 Max-05 自动回充 94%' }
        ],
        checkpoints: [
          { id: 'A1-01', x: -45, z: 0, label: 'A线入口防护点' },
          { id: 'A1-08', x: -12, z: 0, label: '三色灯识别位' },
          { id: 'A1-19', x: 24, z: -8, label: '气压表计读数位' },
          { id: 'A1-28', x: 24, z: 16, label: '充电桩回充点' }
        ],
        robotId: 'D2-05'
      }
    },
    {
      id: 'Z02', code: 'A2', name: '2# 冲压与焊装车间', type: '重型制造车间',
      area: '16,800 m²', floors: '1 层高跨', height: 18.0, points: 36,
      status: 'warning', riskScore: 68, lastPatrol: '16:25', tempMax: '58.4°C',
      focusAlgos: ['未戴安全帽', '反光衣/防尘面具', '轴承红外测温'],
      bx: 4, bz: -36, bw: 58, bd: 36, bh: 20, color: 0x5C4622,
      mx: 37, my: 10, mw: 31, mh: 34,
      interior: {
        desc: '重型冲压线与焊装工位 · 重点监测作业人员劳保穿戴合规与液压泵站/空压机温升',
        equipment: [
          { label: '1# 800T 冲压机台', x: -34, z: -18, w: 22, d: 14, h: 11, color: 0x334E68, status: 'normal', reading: '液压油温 47.6°C（正常）' },
          { label: '2# 螺杆空压机', x: 4, z: -18, w: 22, d: 14, h: 9, color: 0x7C4A15, status: 'warning', reading: '驱动轴承 58.4°C（关注）' },
          { label: '焊装东侧 07 号工位', x: 36, z: 14, w: 20, d: 14, h: 7, color: 0x854D0E, status: 'warning', reading: '今日检出未戴安全帽 1 起（已整改）' },
          { label: '防尘打磨区', x: -26, z: 16, w: 32, d: 12, h: 7, color: 0x1E4E79, status: 'normal', reading: '防尘面具穿戴合规' }
        ],
        checkpoints: [
          { id: 'A2-02', x: -34, z: 0, label: '1# 冲压测温位' },
          { id: 'A2-05', x: 4, z: 0, label: '空压机红外位' },
          { id: 'A2-07', x: 30, z: 4, label: '焊装防护抽查位' }
        ],
        robotId: 'D2-03'
      }
    },
    {
      id: 'Z03', code: 'P1', name: '110kV 高压配电室', type: '核心动力保障区',
      area: '3,400 m²', floors: '2 层', height: 11.5, points: 28,
      status: 'danger', riskScore: 89, lastPatrol: '16:29', tempMax: '84.6°C',
      focusAlgos: ['红外测温 (±2°C)', '数字表计读数', '明火与烟雾'],
      bx: 68, bz: -34, bw: 38, bd: 34, bh: 14, color: 0x7F1D2D,
      mx: 71, my: 10, mw: 23, mh: 34,
      interior: {
        desc: '110kV 高压开关柜与主变室 · 当前 #3 高压配电柜 A 相母排接头检出 84.6°C 紧急超温告警',
        equipment: [
          { label: '#1 高压进线柜', x: -36, z: -16, w: 14, d: 10, h: 10, color: 0x1E4E79, status: 'normal', reading: '最高温 42.1°C（正常）' },
          { label: '#2 高压计量柜', x: -16, z: -16, w: 14, d: 10, h: 10, color: 0x1E4E79, status: 'normal', reading: '最高温 45.8°C（正常）' },
          { label: '#3 高压配电柜（紧急超温）', x: 4, z: -16, w: 14, d: 10, h: 10, color: 0xDC2626, status: 'danger', reading: '母排接头 84.6°C ▲超限（阈值75°C）' },
          { label: '#4 高压联络柜', x: 24, z: -16, w: 14, d: 10, h: 10, color: 0x1E4E79, status: 'normal', reading: '最高温 48.2°C（正常）' },
          { label: '1# 干式主变压器', x: -16, z: 18, w: 28, d: 14, h: 11, color: 0x0F516E, status: 'normal', reading: '绕组温度 54.0°C（正常）' },
          { label: '直流屏与保护测控柜', x: 24, z: 18, w: 24, d: 12, h: 9, color: 0x1E4E79, status: 'normal', reading: '表计电压 220.4V 正常' }
        ],
        checkpoints: [
          { id: 'P1-04', x: -26, z: 2, label: '#1-#2 柜红外位' },
          { id: 'P1-08', x: 4, z: 2, label: '#3 柜超温报警位' },
          { id: 'P1-14', x: 24, z: 2, label: '直流屏表计位' }
        ],
        robotId: 'D2-01'
      }
    },
    {
      id: 'Z04', code: 'W1', name: '成品立体仓与装卸区', type: '自动化仓储物流',
      area: '22,500 m²', floors: '1 层高架', height: 16.5, points: 38,
      status: 'warning', riskScore: 54, lastPatrol: '16:21', tempMax: '32.1°C',
      focusAlgos: ['卷帘门关闭状态', '叉车占道', '烟火识别'],
      bx: -54, bz: 36, bw: 72, bd: 38, bh: 18, color: 0x164E63,
      mx: 6, my: 60, mw: 46, mh: 32,
      interior: {
        desc: '高架立体货架与 4 处装卸卷帘门 · 实时监测消防卷帘门闭合状态与装卸区秩序',
        equipment: [
          { label: 'A 区高位立体货架', x: -28, z: -18, w: 46, d: 10, h: 12, color: 0x155E75, status: 'normal', reading: '温湿度与烟感正常' },
          { label: 'B 区高位立体货架', x: -28, z: 16, w: 46, d: 10, h: 12, color: 0x155E75, status: 'normal', reading: '通道畅通无堆堵' },
          { label: '2# 装卸卷帘门（未闭合）', x: 32, z: -14, w: 12, d: 14, h: 9, color: 0xD97706, status: 'warning', reading: '检测到门体未完全闭合' },
          { label: '3# 装卸卷帘门', x: 32, z: 14, w: 12, d: 14, h: 9, color: 0x0E7490, status: 'normal', reading: '已规范闭合' }
        ],
        checkpoints: [
          { id: 'W1-03', x: -34, z: 0, label: '货架主通道' },
          { id: 'W1-12', x: 16, z: -10, label: '2# 卷帘门检测位' },
          { id: 'W1-18', x: 16, z: 12, label: '3# 卷帘门与表计位' }
        ],
        robotId: 'D2-04'
      }
    },
    {
      id: 'Z05', code: 'H1', name: '危化品与辅料库房', type: '防爆重点管控区',
      area: '6,200 m²', floors: '1 层', height: 9.5, points: 24,
      status: 'normal', riskScore: 34, lastPatrol: '16:12', tempMax: '27.8°C',
      focusAlgos: ['明火与烟雾', '人员抽烟识别', '夜间入侵监测'],
      bx: 34, bz: 38, bw: 48, bd: 34, bh: 11, color: 0x3B2868,
      mx: 56, my: 60, mw: 38, mh: 32,
      interior: {
        desc: '防爆级危化品与溶剂库房 · 全程开启烟火、抽烟与异常温度监测，严禁火种',
        equipment: [
          { label: '1# 防爆溶剂存储间', x: -24, z: -14, w: 28, d: 14, h: 8, color: 0x4C1D95, status: 'normal', reading: '最高温 26.4°C · 无烟火' },
          { label: '2# 辅料防爆存储间', x: 20, z: -14, w: 28, d: 14, h: 8, color: 0x4C1D95, status: 'normal', reading: '最高温 27.8°C · 正常' },
          { label: '西侧防爆门禁区', x: -22, z: 16, w: 26, d: 10, h: 7, color: 0x312E81, status: 'normal', reading: '门禁已锁闭' },
          { label: '消防喷淋阀组间', x: 22, z: 16, w: 24, d: 10, h: 7, color: 0x1E40AF, status: 'normal', reading: '管网水压 0.85 MPa' }
        ],
        checkpoints: [
          { id: 'H1-02', x: -24, z: 2, label: '西侧防爆门点位' },
          { id: 'H1-09', x: 0, z: 2, label: '中庭烟火监测位' },
          { id: 'H1-16', x: 24, z: 2, label: '消防阀组表计位' }
        ],
        robotId: 'D2-06'
      }
    },
    {
      id: 'Z06', code: 'G1', name: '厂区中央主干道与消防环道', type: '物流通道 / 消防车道',
      area: '19,300 m²', floors: '室外通道', height: 0, points: 18,
      status: 'warning', riskScore: 61, lastPatrol: '16:27', tempMax: '21.5°C',
      focusAlgos: ['电动叉车占道', '消防通道违停', '车牌识别'],
      bx: 0, bz: 2, bw: 196, bd: 18, bh: 0.4, color: 0x1B3A52, isRoad: true,
      mx: 6, my: 47, mw: 88, mh: 10,
      interior: null
    }
  ];

  const robots = [
    {
      id: 'D2-01', name: 'D2 Max-01（动力巡检犬）', shortName: 'D2 Max-01',
      model: 'AGIBOT D2 Max + DH 巡逻组件', status: 'patrolling', statusText: '巡检中',
      battery: 82, health: 99, signal: '5G 满格 (-54dBm)', payloadStatus: '双光云台+四合一喊话 正常',
      zoneId: 'Z03', zoneName: '110kV 高压配电室', checkpoint: 'P1-08 #3 高压配电柜',
      taskName: '高压配电室红外测温专巡', taskProgress: 74, speed: '0.8 m/s',
      todayRounds: 6, todayKm: 4.8, thermalPeak: '84.6°C',
      rx: 83, ry: 27,
      sceneType: 'thermal', aiTag: '红外测温超限 84.6°C（#3柜母排）', activeAlertId: 'AL-20261227-01'
    },
    {
      id: 'D2-02', name: 'D2 Max-02（通道安防犬）', shortName: 'D2 Max-02',
      model: 'AGIBOT D2 Max + DH 巡逻组件', status: 'patrolling', statusText: '巡检中',
      battery: 68, health: 97, signal: 'Wi-Fi 6 (-61dBm)', payloadStatus: '双光云台+四合一喊话 正常',
      zoneId: 'Z06', zoneName: '厂区中央主干道', checkpoint: 'G1-04 主干道 B3 装卸口',
      taskName: '厂区主干道与消防环道巡逻', taskProgress: 58, speed: '1.1 m/s',
      todayRounds: 7, todayKm: 6.2, thermalPeak: '34.2°C',
      rx: 46, ry: 52,
      sceneType: 'forklift', aiTag: '电动叉车占用主干道 · 已语音劝离', activeAlertId: 'AL-20261227-02'
    },
    {
      id: 'D2-03', name: 'D2 Max-03（车间EHS犬）', shortName: 'D2 Max-03',
      model: 'AGIBOT D2 Max + DH 巡逻组件', status: 'patrolling', statusText: '巡检中',
      battery: 76, health: 98, signal: 'Wi-Fi 6 (-58dBm)', payloadStatus: '双光云台+四合一喊话 正常',
      zoneId: 'Z02', zoneName: '2# 冲压与焊装车间', checkpoint: 'A2-07 焊装线东侧 07 号工位',
      taskName: '2# 车间人员防护 EHS 巡查', taskProgress: 65, speed: '0.7 m/s',
      todayRounds: 5, todayKm: 3.9, thermalPeak: '58.4°C',
      rx: 53, ry: 29,
      sceneType: 'helmet', aiTag: '安全帽/反光衣实时检测中', activeAlertId: null
    },
    {
      id: 'D2-04', name: 'D2 Max-04（仓储巡检犬）', shortName: 'D2 Max-04',
      model: 'AGIBOT D2 Max + DH 巡逻组件', status: 'patrolling', statusText: '巡检中',
      battery: 91, health: 99, signal: '5G 满格 (-52dBm)', payloadStatus: '双光云台+四合一喊话 正常',
      zoneId: 'Z04', zoneName: '成品立体仓与装卸区', checkpoint: 'W1-12 2# 卷帘门与表计位',
      taskName: '成品立体仓表计与卷帘门巡检', taskProgress: 86, speed: '0.9 m/s',
      todayRounds: 5, todayKm: 4.5, thermalPeak: '29.4°C',
      rx: 32, ry: 75,
      sceneType: 'gauge', aiTag: '表计 0.62 MPa 正常 · 2#卷帘门未闭合', activeAlertId: 'AL-20261227-03'
    },
    {
      id: 'D2-05', name: 'D2 Max-05（机动备勤犬）', shortName: 'D2 Max-05',
      model: 'AGIBOT D2 Max + DH 巡逻组件', status: 'charging', statusText: '自动充电中',
      battery: 94, health: 100, signal: 'Wi-Fi 6 (-50dBm)', payloadStatus: '双光云台+四合一喊话 待命',
      zoneId: 'Z01', zoneName: '1# 总装车间充电坞', checkpoint: 'A1-28 2 号自动充电桩',
      taskName: '待命（18:00 接替夜班周界巡逻）', taskProgress: 100, speed: '0.0 m/s',
      todayRounds: 4, todayKm: 3.1, thermalPeak: '28.0°C',
      rx: 20, ry: 31,
      sceneType: 'standby', aiTag: '充电桩对接正常 · 随时可调度', activeAlertId: null
    },
    {
      id: 'D2-06', name: 'D2 Max-06（危化巡检犬）', shortName: 'D2 Max-06',
      model: 'AGIBOT D2 Max + DH 巡逻组件', status: 'offline', statusText: '通信异常',
      battery: 38, health: 74, signal: '离线 (12分钟)', payloadStatus: '链路中断',
      zoneId: 'Z05', zoneName: '危化品与辅料库房', checkpoint: 'H1-02 西侧防爆门外 15m',
      taskName: '危化库房烟火巡检（已暂停）', taskProgress: 41, speed: '0.0 m/s',
      todayRounds: 3, todayKm: 2.1, thermalPeak: '--',
      rx: 74, ry: 76,
      sceneType: 'offline', aiTag: '无线回传中断 · 已生成设备告警', activeAlertId: 'AL-20261227-05'
    }
  ];

  // 告警严格对齐基线级别：紧急 / 警告 / 提示；来源：AI 告警 / 设备告警；状态：待复核 / 正报 / 误报
  const defaultAlerts = [
    {
      id: 'AL-20261227-01',
      source: 'AI 告警',
      level: '紧急',
      category: '设备状态与测温',
      algorithm: '红外热成像测温',
      title: '110kV 配电室 #3 高压柜母排接头超温（84.6°C）',
      desc: 'D2 Max-01 巡检至 P1-08 点位时，红外热成像检出 #3 高压柜 A 相母排接头最高温 84.6°C，超出预警阈值（75.0°C）9.6°C。',
      zoneId: 'Z03', zoneName: '110kV 高压配电室', pointName: 'P1-08 #3 高压配电柜',
      robotId: 'D2-01', robotName: 'D2 Max-01', time: '16:28:14', confidence: '98.4%',
      reading: '84.6°C（阈值 ≤ 75.0°C）',
      status: 'pending', statusLabel: '待复核',
      sceneType: 'thermal', hasDualSpectrum: true,
      linkage: [
        { name: '推送飞书「设备动力值班群」', status: 'success', time: '16:28:15' },
        { name: '触发中控声光告警提醒', status: 'success', time: '16:28:15' },
        { name: '30x 变焦双光复拍取证', status: 'success', time: '16:28:18' }
      ],
      timeline: [
        { time: '16:28:14', text: 'D2 Max-01 端侧 AI 识别红外热点超限（84.6°C）', done: true },
        { time: '16:28:15', text: '自动联动：推送飞书动力群 + 中控声光提醒', done: true },
        { time: '16:28:18', text: '采集可见光 + 红外双光特写证据图', done: true },
        { time: '待复核', text: '待值守员人工复核（确认正报/误报）并通知电气班组', done: false }
      ]
    },
    {
      id: 'AL-20261227-02',
      source: 'AI 告警',
      level: '警告',
      category: '通道与秩序治理',
      algorithm: '电动叉车占用主干道',
      title: '厂区中央主干道 B3 装卸口电动叉车违停占道',
      desc: 'D2 Max-02 巡逻主干道时识别到 1 台黄色电动叉车占用物流与消防主通道，已通过四合一载荷自动语音喊话劝离并推送物流班长。',
      zoneId: 'Z06', zoneName: '厂区中央主干道与消防环道', pointName: 'G1-04 主干道 B3 口',
      robotId: 'D2-02', robotName: 'D2 Max-02', time: '16:23:40', confidence: '96.2%',
      reading: '主干道占道抓拍',
      status: 'pending', statusLabel: '待复核',
      sceneType: 'forklift', hasDualSpectrum: false,
      linkage: [
        { name: '四合一载荷预置语音循环喊话劝离', status: 'success', time: '16:23:41' },
        { name: '推送飞书「物流仓储值班群」', status: 'success', time: '16:23:42' }
      ],
      timeline: [
        { time: '16:23:40', text: 'D2 Max-02 沿途抓拍到电动叉车占用主干道', done: true },
        { time: '16:23:41', text: '四合一载荷播报：「主干道禁止停放车辆，请立即驶离」', done: true },
        { time: '16:23:42', text: '同步物流班长飞书通知', done: true },
        { time: '待复核', text: '待值守员确认正报或安排复查通道清空状态', done: false }
      ]
    },
    {
      id: 'AL-20261227-03',
      source: 'AI 告警',
      level: '警告',
      category: '设备状态与测温',
      algorithm: '卷帘门关闭状态识别',
      title: '成品立体仓 2# 装卸口消防卷帘门未完全闭合',
      desc: 'D2 Max-04 巡检至成品立体仓装卸区，AI 识别 2# 卷帘门处于半开滞留状态（非装卸时段），已推送库房值班员核实。',
      zoneId: 'Z04', zoneName: '成品立体仓与装卸区', pointName: 'W1-12 2# 卷帘门',
      robotId: 'D2-04', robotName: 'D2 Max-04', time: '16:19:05', confidence: '94.7%',
      reading: '门体开度约 35%',
      status: 'pending', statusLabel: '待复核',
      sceneType: 'gauge', hasDualSpectrum: false,
      linkage: [
        { name: '四合一载荷语音提示检查卷帘门关闭', status: 'success', time: '16:19:06' },
        { name: '推送库房管理群飞书提醒', status: 'success', time: '16:19:07' }
      ],
      timeline: [
        { time: '16:19:05', text: 'D2 Max-04 巡检成品仓识别 2# 卷帘门未闭合', done: true },
        { time: '16:19:07', text: '自动推送库房值班员核实', done: true },
        { time: '待复核', text: '待人工复核正误报并归档', done: false }
      ]
    },
    {
      id: 'AL-20261227-04',
      source: 'AI 告警',
      level: '提示',
      category: '人员安全防护',
      algorithm: '未佩戴安全帽',
      title: '2# 冲压与焊装车间 07 号工位作业人员未戴安全帽',
      desc: 'D2 Max-03 车间巡查时抓拍 1 名人员未戴安全帽，四合一载荷现场语音提醒后人员 25 秒内完成规范佩戴。',
      zoneId: 'Z02', zoneName: '2# 冲压与焊装车间', pointName: 'A2-07 焊装东侧通道',
      robotId: 'D2-03', robotName: 'D2 Max-03', time: '15:46:12', confidence: '95.1%',
      reading: '现场提醒后已整改',
      status: 'confirmed', statusLabel: '正报',
      sceneType: 'helmet', hasDualSpectrum: false,
      linkage: [
        { name: '四合一载荷语音提醒佩戴安全帽', status: 'success', time: '15:46:13' },
        { name: '记入车间 EHS 合规台账', status: 'success', time: '15:46:14' }
      ],
      timeline: [
        { time: '15:46:12', text: 'D2 Max-03 识别作业人员未佩戴安全帽', done: true },
        { time: '15:46:13', text: '自动语音提醒，现场人员当场佩戴完成', done: true },
        { time: '15:49:02', text: '值守员人工复核标记为「正报」归档', done: true }
      ]
    },
    {
      id: 'AL-20261227-05',
      source: '设备告警',
      level: '紧急',
      category: '设备本体告警',
      algorithm: '终端链路与心跳监测',
      title: 'D2 Max-06 在危化品库房西侧通信信号中断',
      desc: '终端心跳超时 12 分钟，最后定位位于危化品库房西侧防爆门外 15m，系统已自动暂停该任务并通知现场运维检查。',
      zoneId: 'Z05', zoneName: '危化品与辅料库房', pointName: 'H1-02 西侧防爆门',
      robotId: 'D2-06', robotName: 'D2 Max-06', time: '16:15:08', confidence: '100%',
      reading: '剩余电量 38%',
      status: 'device', statusLabel: '通信中断',
      sceneType: 'offline', hasDualSpectrum: false,
      linkage: [
        { name: '推送设备离线通知至运维飞书群', status: 'success', time: '16:15:10' },
        { name: '自动暂停 D2 Max-06 当前危化库任务', status: 'success', time: '16:15:12' }
      ],
      timeline: [
        { time: '16:15:08', text: 'D2 Max-06 无线回传心跳超时', done: true },
        { time: '16:15:12', text: '已通知现场运维排查', done: true }
      ]
    }
  ];

  const patrolPlans = [
    {
      id: 'PL-01', name: '高压配电室红外测温专巡', zoneId: 'Z03', zoneName: '110kV 高压配电室', mapName: '110kV配电室_1F.pgm',
      robotId: 'D2-01', robotName: 'D2 Max-01', repeat: 'daily', times: ['08:00', '10:00', '12:00', '14:00', '16:10', '20:00'],
      schedule: '每日 6 轮（08:00 / 10:00 / 12:00 / 14:00 / 16:10 / 20:00）', loopCount: 1,
      points: 28, algos: ['红外测温', '数字表计', '明火与烟雾'], status: 'running', progress: 74, nextRun: '执行中（剩余 6 分钟）', enabled: true
    },
    {
      id: 'PL-02', name: '厂区主干道与消防环道巡逻', zoneId: 'Z06', zoneName: '厂区中央主干道', mapName: '园区室外主干道_总图.pgm',
      robotId: 'D2-02', robotName: 'D2 Max-02', repeat: 'daily', times: ['08:30', '11:30', '14:00', '16:15'],
      schedule: '每日 4 轮（08:30 / 11:30 / 14:00 / 16:15）', loopCount: 1,
      points: 18, algos: ['叉车占道', '消防违停', '车牌识别'], status: 'running', progress: 58, nextRun: '执行中（剩余 9 分钟）', enabled: true
    },
    {
      id: 'PL-03', name: '2# 冲压与焊装车间 EHS 巡查', zoneId: 'Z02', zoneName: '2# 冲压与焊装车间', mapName: '2号冲压焊装车间_1F.pgm',
      robotId: 'D2-03', robotName: 'D2 Max-03', repeat: 'daily', times: ['09:00', '11:00', '15:20'],
      schedule: '每日 3 轮（09:00 / 11:00 / 15:20）', loopCount: 1,
      points: 36, algos: ['安全帽', '反光衣', '防尘面具', '红外测温'], status: 'running', progress: 65, nextRun: '执行中（剩余 11 分钟）', enabled: true
    },
    {
      id: 'PL-04', name: '成品立体仓表计与卷帘门巡检', zoneId: 'Z04', zoneName: '成品立体仓与装卸区', mapName: '成品立体仓_高架区.pgm',
      robotId: 'D2-04', robotName: 'D2 Max-04', repeat: 'daily', times: ['09:30', '13:30', '15:55', '21:30'],
      schedule: '每日 4 轮（含夜间闭库核查）', loopCount: 1,
      points: 38, algos: ['卷帘门状态', '数字表计', '三色灯'], status: 'running', progress: 86, nextRun: '执行中（剩余 4 分钟）', enabled: true
    },
    {
      id: 'PL-05', name: '全厂周界与重点库房夜间安防', zoneId: 'Z01', zoneName: '1# 总装车间及周界', mapName: '1号总装及周界_联图.pgm',
      robotId: 'D2-05', robotName: 'D2 Max-05', repeat: 'daily', times: ['18:00', '22:00'],
      schedule: '每日夜间 2 轮（18:00 / 22:00 自动出舱续巡）', loopCount: 2,
      points: 46, algos: ['人体检测', '烟火抽烟', '卷帘门闭合'], status: 'scheduled', progress: 0, nextRun: '今日 18:00 自动出舱', enabled: true
    },
    {
      id: 'PL-06', name: '危化品库房防爆区烟火专巡', zoneId: 'Z05', zoneName: '危化品与辅料库房', mapName: '危化品防爆库_1F.pgm',
      robotId: 'D2-06', robotName: 'D2 Max-06', repeat: 'weekly', weekDays: [1, 2, 3, 4, 5, 6, 7], times: ['10:30', '16:00'],
      schedule: '每日 2 轮（10:30 / 16:00）', loopCount: 1,
      points: 24, algos: ['明火烟雾', '抽烟行为', '红外测温'], status: 'paused', progress: 41, nextRun: '设备通信异常暂停', enabled: false
    }
  ];

  // 执行记录 + 全程巡检录像与逐点位识别记录（严格对齐基线任务结果 / 视频存储 / 识别中心）
  const executionRecords = [
    {
      id: 'EX-20261227-027', date: '2026-12-27', planId: 'PL-01', planName: '高压配电室红外测温专巡', execType: '定时任务',
      robotId: 'D2-01', robotName: 'D2 Max-01', mapName: '110kV配电室_1F.pgm', zoneName: '110kV 高压配电室',
      startTime: '16:10', endTime: '进行中', duration: '18分40秒',
      totalPoints: 28, donePoints: 21, missedPoints: 7, pointsDone: '21 / 28', normalCount: 20, alertCount: 1,
      status: '进行中', videoLen: '18:40', videoFile: 'D2-01_110kV_20261227_1610.mp4', videoSize: '342 MB',
      videoScene: 'substation', sceneType: 'thermal', alertId: 'AL-20261227-01',
      pointResults: [
        { id: 'PT-P101', point: 'P1-01 #1 高压进线柜', algo: '红外测温', category: '设备状态与测温', value: '42.1°C（阈值 ≤ 75°C）', shortVal: '42.1°C', time: '16:13:20', offsetPct: 18, ok: true, state: 'done', sceneType: 'thermal', hasIR: true, irLabel: 'MAX 42.1°C 正常' },
        { id: 'PT-P104', point: 'P1-04 #2 高压计量柜', algo: '数字表计', category: '设备状态与测温', value: '10.4 kV（正常范围）', shortVal: '10.4 kV', time: '16:17:45', offsetPct: 38, ok: true, state: 'done', sceneType: 'gauge', hasIR: false, irLabel: '10.4 kV 正常' },
        { id: 'PT-P114', point: 'P1-14 直流屏保护柜', algo: '三色灯/表计', category: '设备状态与测温', value: '220.4 V · 绿灯运行', shortVal: '220.4 V', time: '16:25:10', offsetPct: 62, ok: true, state: 'done', sceneType: 'gauge', hasIR: false, irLabel: '220.4 V 绿灯' },
        { id: 'PT-P108', point: 'P1-08 #3 高压配电柜母排', algo: '红外测温', category: '设备状态与测温', value: '84.6°C（紧急超限）', shortVal: '84.6°C ▲', time: '16:28:14', offsetPct: 75, ok: false, state: 'done', sceneType: 'thermal', hasIR: true, irLabel: 'MAX 84.6°C ▲超限', alertId: 'AL-20261227-01' },
        { id: 'PT-P122', point: 'P1-22 2# 主变散热器', algo: '红外测温', category: '设备状态与测温', value: '待到达巡检点位', shortVal: '待巡', time: '--:--', offsetPct: 90, ok: true, state: 'pending', sceneType: 'thermal', hasIR: true, irLabel: '待巡检' }
      ]
    },
    {
      id: 'EX-20261227-026', date: '2026-12-27', planId: 'PL-04', planName: '成品立体仓表计与卷帘门巡检', execType: '定时任务',
      robotId: 'D2-04', robotName: 'D2 Max-04', mapName: '成品立体仓_高架区.pgm', zoneName: '成品立体仓与装卸区',
      startTime: '15:55', endTime: '16:19', duration: '24分12秒',
      totalPoints: 38, donePoints: 38, missedPoints: 0, pointsDone: '38 / 38', normalCount: 37, alertCount: 1,
      status: '已完成', videoLen: '24:12', videoFile: 'D2-04_W1_20261227_1555.mp4', videoSize: '468 MB',
      videoScene: 'warehouse', sceneType: 'gauge', alertId: 'AL-20261227-03',
      pointResults: [
        { id: 'PT-W103', point: 'W1-03 货架主通道', algo: '明火与烟雾', category: '消防与环境安全', value: '无烟火 · 正常', shortVal: '无烟火', time: '16:02:11', offsetPct: 24, ok: true, state: 'done', sceneType: 'gauge', hasIR: false, irLabel: '通道环境正常' },
        { id: 'PT-W118', point: 'W1-18 3# 卷帘门与表计', algo: '数字表计/卷帘门', category: '设备状态与测温', value: '0.62 MPa · 已闭合', shortVal: '0.62 MPa', time: '16:16:30', offsetPct: 58, ok: true, state: 'done', sceneType: 'gauge', hasIR: false, irLabel: '0.62 MPa 已闭合' },
        { id: 'PT-W124', point: 'W1-24 消防喷淋压力表', algo: '数字表计', category: '设备状态与测温', value: '0.85 MPa（正常）', shortVal: '0.85 MPa', time: '16:18:12', offsetPct: 76, ok: true, state: 'done', sceneType: 'gauge', hasIR: false, irLabel: '0.85 MPa 正常' },
        { id: 'PT-W112', point: 'W1-12 2# 装卸卷帘门', algo: '卷帘门状态', category: '设备状态与测温', value: '未闭合（开度35%）', shortVal: '未闭合 ▲', time: '16:19:05', offsetPct: 92, ok: false, state: 'done', sceneType: 'gauge', hasIR: false, irLabel: '2#卷帘门未闭合', alertId: 'AL-20261227-03' }
      ]
    },
    {
      id: 'EX-20261227-025', date: '2026-12-27', planId: 'PL-03', planName: '2# 冲压与焊装车间 EHS 巡查', execType: '定时任务',
      robotId: 'D2-03', robotName: 'D2 Max-03', mapName: '2号冲压焊装车间_1F.pgm', zoneName: '2# 冲压与焊装车间',
      startTime: '15:20', endTime: '15:49', duration: '29分05秒',
      totalPoints: 36, donePoints: 36, missedPoints: 0, pointsDone: '36 / 36', normalCount: 35, alertCount: 1,
      status: '已完成', videoLen: '29:05', videoFile: 'D2-03_A2_20261227_1520.mp4', videoSize: '548 MB',
      videoScene: 'workshop', sceneType: 'helmet', alertId: 'AL-20261227-04',
      pointResults: [
        { id: 'PT-A202', point: 'A2-02 1# 冲压液压泵站', algo: '红外测温', category: '设备状态与测温', value: '47.6°C（正常）', shortVal: '47.6°C', time: '15:28:15', offsetPct: 26, ok: true, state: 'done', sceneType: 'thermal', hasIR: true, irLabel: 'MAX 47.6°C 正常' },
        { id: 'PT-A205', point: 'A2-05 2# 空压机轴承', algo: '红外测温', category: '设备状态与测温', value: '58.4°C（正常）', shortVal: '58.4°C', time: '15:35:40', offsetPct: 52, ok: true, state: 'done', sceneType: 'thermal', hasIR: true, irLabel: 'MAX 58.4°C 正常' },
        { id: 'PT-A207', point: 'A2-07 焊装东侧 07 工位', algo: '未佩戴安全帽', category: '人员安全防护', value: '未戴安全帽（已整改）', shortVal: '未戴帽 ▲', time: '15:46:12', offsetPct: 82, ok: false, state: 'done', sceneType: 'helmet', hasIR: false, irLabel: '未戴安全帽', alertId: 'AL-20261227-04' },
        { id: 'PT-A212', point: 'A2-12 防尘打磨区', algo: '防尘面具识别', category: '人员安全防护', value: '穿戴规范 · 正常', shortVal: '全员合规', time: '15:48:30', offsetPct: 95, ok: true, state: 'done', sceneType: 'helmet', hasIR: false, irLabel: '面具穿戴合规' }
      ]
    },
    {
      id: 'EX-20261227-024', date: '2026-12-27', planId: 'PL-02', planName: '厂区主干道与消防环道巡逻', execType: '定时任务',
      robotId: 'D2-02', robotName: 'D2 Max-02', mapName: '园区室外主干道_总图.pgm', zoneName: '厂区中央主干道',
      startTime: '14:00', endTime: '14:19', duration: '19分32秒',
      totalPoints: 18, donePoints: 18, missedPoints: 0, pointsDone: '18 / 18', normalCount: 18, alertCount: 0,
      status: '已完成', videoLen: '19:32', videoFile: 'D2-02_ROAD_20261227_1400.mp4', videoSize: '378 MB',
      videoScene: 'roadway', sceneType: 'forklift', alertId: null,
      pointResults: [
        { id: 'PT-G101', point: 'G1-01 东门物流主干道', algo: '叉车占道', category: '通道与秩序治理', value: '通道畅通 · 正常', shortVal: '畅通', time: '14:04:12', offsetPct: 22, ok: true, state: 'done', sceneType: 'forklift', hasIR: false, irLabel: '主干道畅通' },
        { id: 'PT-G104', point: 'G1-04 主干道 B3 装卸口', algo: '消防通道', category: '通道与秩序治理', value: '无违停占用 · 正常', shortVal: '无占道', time: '14:09:45', offsetPct: 54, ok: true, state: 'done', sceneType: 'forklift', hasIR: false, irLabel: 'B3口无占道' },
        { id: 'PT-G112', point: 'G1-12 北侧消防环道', algo: '车牌与违停', category: '通道与秩序治理', value: '无异常车辆 · 正常', shortVal: '正常', time: '14:15:20', offsetPct: 86, ok: true, state: 'done', sceneType: 'forklift', hasIR: false, irLabel: '消防环道畅通' }
      ]
    },
    {
      id: 'EX-20261227-022', date: '2026-12-27', planId: 'PL-05', planName: '1# 总装产线三色灯与气压表巡检', execType: '临时任务',
      robotId: 'D2-05', robotName: 'D2 Max-05', mapName: '1号总装及周界_联图.pgm', zoneName: '1# 总装车间',
      startTime: '13:10', endTime: '13:34', duration: '24分05秒',
      totalPoints: 42, donePoints: 42, missedPoints: 0, pointsDone: '42 / 42', normalCount: 42, alertCount: 0,
      status: '已完成', videoLen: '24:05', videoFile: 'D2-05_A1_20261227_1310.mp4', videoSize: '452 MB',
      videoScene: 'assembly', sceneType: 'gauge', alertId: null,
      pointResults: [
        { id: 'PT-A101', point: 'A1-01 总装 A 线入口防护位', algo: '安全帽/工装', category: '人员安全防护', value: '穿戴规范 · 正常', shortVal: '合规', time: '13:14:20', offsetPct: 20, ok: true, state: 'done', sceneType: 'helmet', hasIR: false, irLabel: '工装穿戴合规' },
        { id: 'PT-A108', point: 'A1-08 产线三色灯监测位', algo: '设备三色灯', category: '设备状态与测温', value: '绿灯正常运行', shortVal: '绿灯', time: '13:21:15', offsetPct: 52, ok: true, state: 'done', sceneType: 'gauge', hasIR: false, irLabel: '三色灯 绿灯' },
        { id: 'PT-A119', point: 'A1-19 压缩空气表计站', algo: '数字表计', category: '设备状态与测温', value: '0.62 MPa（正常）', shortVal: '0.62 MPa', time: '13:29:40', offsetPct: 84, ok: true, state: 'done', sceneType: 'gauge', hasIR: false, irLabel: '0.62 MPa 正常' }
      ]
    },
    {
      id: 'EX-20261227-021', date: '2026-12-27', planId: 'PL-01', planName: '高压配电室红外测温专巡（午班）', execType: '定时任务',
      robotId: 'D2-01', robotName: 'D2 Max-01', mapName: '110kV配电室_1F.pgm', zoneName: '110kV 高压配电室',
      startTime: '12:00', endTime: '12:21', duration: '21分18秒',
      totalPoints: 28, donePoints: 28, missedPoints: 0, pointsDone: '28 / 28', normalCount: 28, alertCount: 0,
      status: '已完成', videoLen: '21:18', videoFile: 'D2-01_110kV_20261227_1200.mp4', videoSize: '410 MB',
      videoScene: 'substation', sceneType: 'thermal', alertId: null,
      pointResults: [
        { id: 'PT-P101', point: 'P1-01 #1 高压进线柜', algo: '红外测温', category: '设备状态与测温', value: '41.5°C（正常）', shortVal: '41.5°C', time: '12:04:10', offsetPct: 20, ok: true, state: 'done', sceneType: 'thermal', hasIR: true, irLabel: 'MAX 41.5°C 正常' },
        { id: 'PT-P104', point: 'P1-04 #2 高压计量柜', algo: '数字表计', category: '设备状态与测温', value: '10.3 kV（正常）', shortVal: '10.3 kV', time: '12:09:22', offsetPct: 48, ok: true, state: 'done', sceneType: 'gauge', hasIR: false, irLabel: '10.3 kV 正常' },
        { id: 'PT-P108', point: 'P1-08 #3 高压配电柜母排', algo: '红外测温', category: '设备状态与测温', value: '73.8°C（临近阈值）', shortVal: '73.8°C', time: '12:15:40', offsetPct: 76, ok: true, state: 'done', sceneType: 'thermal', hasIR: true, irLabel: 'MAX 73.8°C 正常' },
        { id: 'PT-P114', point: 'P1-14 直流屏保护柜', algo: '三色灯/表计', category: '设备状态与测温', value: '220.2 V · 绿灯', shortVal: '220.2 V', time: '12:19:50', offsetPct: 92, ok: true, state: 'done', sceneType: 'gauge', hasIR: false, irLabel: '220.2 V 绿灯' }
      ]
    }
  ];

  // 通用点位多轮对比数据（按点位跨轮次对比读数/抓拍，不绑定固定区域数量）
  const pointHistories = [
    {
      id: 'PT-P108', name: 'P1-08 #3 高压配电柜母排', mapName: '110kV配电室_1F.pgm',
      algo: '红外测温', category: '设备状态与测温', metricType: 'numeric', unit: '°C', threshold: 75,
      robotName: 'D2 Max-01', latestVal: '84.6°C', latestOk: false, sceneType: 'thermal', hasIR: true,
      summary: '今日连续 5 轮呈单调温升（62.4°C → 84.6°C），14:15 起突破 75°C 阈值并触发紧急告警，建议安排停电紧固母排螺栓。',
      samples: [
        { time: '08:15', runId: 'EX-20261227-015', num: 62.4, text: '62.4°C', delta: '基准', ok: true, irLabel: 'MAX 62.4°C 正常' },
        { time: '10:12', runId: 'EX-20261227-018', num: 68.1, text: '68.1°C', delta: '+5.7°C', ok: true, irLabel: 'MAX 68.1°C 正常' },
        { time: '12:15', runId: 'EX-20261227-021', num: 73.8, text: '73.8°C', delta: '+5.7°C', ok: true, irLabel: 'MAX 73.8°C 临近阈值' },
        { time: '14:18', runId: 'EX-20261227-023', num: 78.6, text: '78.6°C', delta: '+4.8°C ▲', ok: false, irLabel: 'MAX 78.6°C ▲超限' },
        { time: '16:28', runId: 'EX-20261227-027', num: 84.6, text: '84.6°C', delta: '+6.0°C ▲', ok: false, irLabel: 'MAX 84.6°C ▲超限' }
      ]
    },
    {
      id: 'PT-A205', name: 'A2-05 2# 螺杆空压机轴承', mapName: '2号冲压焊装车间_1F.pgm',
      algo: '红外测温', category: '设备状态与测温', metricType: 'numeric', unit: '°C', threshold: 70,
      robotName: 'D2 Max-03', latestVal: '58.4°C', latestOk: true, sceneType: 'thermal', hasIR: true,
      summary: '今日 4 轮巡检温度维持在 54.2°C ~ 58.4°C 安全区间内（≤ 70°C 阈值），随产线负荷平稳波动，运行健康。',
      samples: [
        { time: '09:14', runId: 'EX-20261227-016', num: 54.2, text: '54.2°C', delta: '基准', ok: true, irLabel: 'MAX 54.2°C 正常' },
        { time: '11:18', runId: 'EX-20261227-019', num: 56.1, text: '56.1°C', delta: '+1.9°C', ok: true, irLabel: 'MAX 56.1°C 正常' },
        { time: '13:40', runId: 'EX-20261227-022', num: 57.3, text: '57.3°C', delta: '+1.2°C', ok: true, irLabel: 'MAX 57.3°C 正常' },
        { time: '15:35', runId: 'EX-20261227-025', num: 58.4, text: '58.4°C', delta: '+1.1°C', ok: true, irLabel: 'MAX 58.4°C 正常' }
      ]
    },
    {
      id: 'PT-W112', name: 'W1-12 2# 装卸消防卷帘门', mapName: '成品立体仓_高架区.pgm',
      algo: '卷帘门状态', category: '设备状态与测温', metricType: 'status', unit: '', threshold: null,
      robotName: 'D2 Max-04', latestVal: '未闭合 (35%)', latestOk: false, sceneType: 'gauge', hasIR: false,
      summary: '前 3 轮均检测为规范闭合；16:19 非装卸时段出现半开滞留（开度约 35%），已推送库房值班员现场确认。',
      samples: [
        { time: '09:48', runId: 'EX-20261227-017', text: '规范闭合', delta: '正常', ok: true, irLabel: '2#卷帘门 已闭合' },
        { time: '11:52', runId: 'EX-20261227-020', text: '规范闭合', delta: '正常', ok: true, irLabel: '2#卷帘门 已闭合' },
        { time: '13:50', runId: 'EX-20261227-022', text: '规范闭合', delta: '正常', ok: true, irLabel: '2#卷帘门 已闭合' },
        { time: '16:19', runId: 'EX-20261227-026', text: '未闭合 35%', delta: '异常 ▲', ok: false, irLabel: '2#卷帘门 未闭合' }
      ]
    },
    {
      id: 'PT-A207', name: 'A2-07 焊装东侧 07 号工位', mapName: '2号冲压焊装车间_1F.pgm',
      algo: '安全帽/反光衣', category: '人员安全防护', metricType: 'status', unit: '', threshold: null,
      robotName: 'D2 Max-03', latestVal: '已整改合规', latestOk: false, sceneType: 'helmet', hasIR: false,
      summary: '今日 4 轮防护抽查中，15:46 检出 1 起未佩戴安全帽，四合一喊话提醒后 25 秒内现场整改，整体合规率 75%。',
      samples: [
        { time: '09:22', runId: 'EX-20261227-016', text: '全员佩戴规范', delta: '合规', ok: true, irLabel: '防护穿戴合规' },
        { time: '11:25', runId: 'EX-20261227-019', text: '全员佩戴规范', delta: '合规', ok: true, irLabel: '防护穿戴合规' },
        { time: '13:45', runId: 'EX-20261227-022', text: '全员佩戴规范', delta: '合规', ok: true, irLabel: '防护穿戴合规' },
        { time: '15:46', runId: 'EX-20261227-025', text: '1人未戴安全帽', delta: '已劝改', ok: false, irLabel: '未戴安全帽 (95.1%)' }
      ]
    },
    {
      id: 'PT-G104', name: 'G1-04 主干道 B3 装卸口', mapName: '园区室外主干道_总图.pgm',
      algo: '叉车占道/消防通道', category: '通道与秩序治理', metricType: 'status', unit: '', threshold: null,
      robotName: 'D2 Max-02', latestVal: '叉车占道劝离', latestOk: false, sceneType: 'forklift', hasIR: false,
      summary: '上午及午间物流通道保持畅通；16:23 装卸高峰出现电动叉车临停占道，语音劝离并通知物流班长。',
      samples: [
        { time: '08:42', runId: 'EX-20261227-014', text: '通道畅通', delta: '正常', ok: true, irLabel: 'B3装卸口 畅通' },
        { time: '11:40', runId: 'EX-20261227-019', text: '通道畅通', delta: '正常', ok: true, irLabel: 'B3装卸口 畅通' },
        { time: '14:09', runId: 'EX-20261227-024', text: '通道畅通', delta: '正常', ok: true, irLabel: 'B3装卸口 畅通' },
        { time: '16:23', runId: 'EX-20261227-027', text: '电动叉车占道', delta: '劝离中', ok: false, irLabel: '电动叉车占道 96.2%' }
      ]
    },
    {
      id: 'PT-P101', name: 'P1-01 #1 高压进线柜', mapName: '110kV配电室_1F.pgm',
      algo: '红外测温', category: '设备状态与测温', metricType: 'numeric', unit: '°C', threshold: 75,
      robotName: 'D2 Max-01', latestVal: '42.1°C', latestOk: true, sceneType: 'thermal', hasIR: true,
      summary: '今日 4 轮测温稳定在 40.8°C ~ 42.1°C，远低于 75°C 阈值，对比同室 #3 柜状态非常健康。',
      samples: [
        { time: '08:05', runId: 'EX-20261227-015', num: 40.8, text: '40.8°C', delta: '基准', ok: true, irLabel: 'MAX 40.8°C 正常' },
        { time: '10:04', runId: 'EX-20261227-018', num: 41.2, text: '41.2°C', delta: '+0.4°C', ok: true, irLabel: 'MAX 41.2°C 正常' },
        { time: '12:04', runId: 'EX-20261227-021', num: 41.5, text: '41.5°C', delta: '+0.3°C', ok: true, irLabel: 'MAX 41.5°C 正常' },
        { time: '16:13', runId: 'EX-20261227-027', num: 42.1, text: '42.1°C', delta: '+0.6°C', ok: true, irLabel: 'MAX 42.1°C 正常' }
      ]
    },
    {
      id: 'PT-W124', name: 'W1-24 消防喷淋管网压力表', mapName: '成品立体仓_高架区.pgm',
      algo: '数字表计', category: '设备状态与测温', metricType: 'numeric', unit: 'MPa', threshold: 0.95,
      robotName: 'D2 Max-04', latestVal: '0.85 MPa', latestOk: true, sceneType: 'gauge', hasIR: false,
      summary: '消防管网水压持续稳定在 0.84 ~ 0.85 MPa 标准区间，指针与数显读数一致。',
      samples: [
        { time: '09:50', runId: 'EX-20261227-017', num: 0.84, text: '0.84 MPa', delta: '基准', ok: true, irLabel: '0.84 MPa 正常' },
        { time: '11:55', runId: 'EX-20261227-020', num: 0.85, text: '0.85 MPa', delta: '+0.01', ok: true, irLabel: '0.85 MPa 正常' },
        { time: '13:52', runId: 'EX-20261227-022', num: 0.85, text: '0.85 MPa', delta: '持平', ok: true, irLabel: '0.85 MPa 正常' },
        { time: '16:18', runId: 'EX-20261227-026', num: 0.85, text: '0.85 MPa', delta: '持平', ok: true, irLabel: '0.85 MPa 正常' }
      ]
    }
  ];

  const weeklyTrend = [
    { label: '12-21', ehs: 4, channel: 3, equipment: 2, fire: 1, rate: 93.2 },
    { label: '12-22', ehs: 3, channel: 2, equipment: 2, fire: 0, rate: 94.8 },
    { label: '12-23', ehs: 3, channel: 3, equipment: 1, fire: 1, rate: 95.1 },
    { label: '12-24', ehs: 2, channel: 2, equipment: 1, fire: 0, rate: 96.4 },
    { label: '12-25', ehs: 2, channel: 1, equipment: 1, fire: 0, rate: 97.2 },
    { label: '12-26', ehs: 1, channel: 2, equipment: 0, fire: 0, rate: 97.9 },
    { label: '今日',  ehs: 1, channel: 1, equipment: 2, fire: 0, rate: 98.1 }
  ];

  const thermalSeries = {
    cabinet3: {
      name: '#3 高压配电柜 A 相母排接头',
      zone: '110kV 高压配电室',
      threshold: 75,
      points: [
        { d: '12-18', v: 58.2 }, { d: '12-19', v: 59.4 }, { d: '12-20', v: 60.1 },
        { d: '12-21', v: 62.5 }, { d: '12-22', v: 64.0 }, { d: '12-23', v: 66.8 },
        { d: '12-24', v: 69.2 }, { d: '12-25', v: 72.1 }, { d: '12-26', v: 76.4 },
        { d: '今日',  v: 84.6 }
      ],
      insight: '12-26 测得 76.4°C 已首次超出 75°C 预警阈值，今日续升至 84.6°C（连续第 2 日超限，红外精度 ±2°C），建议结合现场双光证据安排电气排查。'
    },
    compressor2: {
      name: '2# 螺杆空压机驱动端轴承',
      zone: '2# 冲压与焊装车间',
      threshold: 70,
      points: [
        { d: '12-18', v: 51.0 }, { d: '12-19', v: 52.3 }, { d: '12-20', v: 51.8 },
        { d: '12-21', v: 53.2 }, { d: '12-22', v: 54.1 }, { d: '12-23', v: 53.6 },
        { d: '12-24', v: 55.0 }, { d: '12-25', v: 56.2 }, { d: '12-26', v: 57.5 },
        { d: '今日',  v: 58.4 }
      ],
      insight: '处于安全区间（≤ 70°C），较上周微升 4.2°C，机器狗将继续每 2 小时自动跟踪巡测。'
    },
    pump1: {
      name: '冲压线 1# 液压泵站油箱',
      zone: '2# 冲压与焊装车间',
      threshold: 65,
      points: [
        { d: '12-18', v: 46.5 }, { d: '12-19', v: 47.0 }, { d: '12-20', v: 46.8 },
        { d: '12-21', v: 47.4 }, { d: '12-22', v: 46.9 }, { d: '12-23', v: 47.8 },
        { d: '12-24', v: 48.1 }, { d: '12-25', v: 47.5 }, { d: '12-26', v: 48.0 },
        { d: '今日',  v: 47.6 }
      ],
      insight: '运行平稳，温度波动在 ±1.5°C 正常范围内。'
    }
  };

  const presetVoices = [
    '【通道劝离】厂区主干道与消防通道禁止停放叉车及车辆，请立即驶离！',
    '【安全帽提醒】您已进入生产作业区域，请立即规范佩戴安全帽与反光衣。',
    '【高压警示】前方为 110kV 高压配电重地，非授权人员请勿靠近停留。',
    '【禁烟警示】厂区及库房全面禁止吸烟，请立即熄灭火源配合安全管理。',
    '【夜间安防】巡检机器人正在执行夜间安防巡逻，请注意规范作业。'
  ];

  const roles = [
    { id: 'supervisor', name: '巡检主管', desc: '默认月历排班 · 可启停计划与复核' },
    { id: 'operator', name: '中控值班员', desc: '默认当班执行队列 · 可实时控制与复核' },
    { id: 'director', name: '厂长（只读）', desc: '决策汇报只读视角 · 隐藏设备操控' }
  ];

  const STORAGE_KEY = 'baseline_cmd_portal_v3';
  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        siteId: 'plant-1',
        role: ['supervisor', 'operator', 'director'].includes(s.role) ? s.role : 'supervisor',
        jobs: s.jobs || [],
        adHocTasks: s.adHocTasks || [],
        verifiedRuns: s.verifiedRuns || {},
        drill: s.drill,
        alertStatuses: s.alertStatuses || {},
        planEnabled: s.planEnabled || {},
        roiConfig: s.roiConfig || { factor: 1.0, hourlyWage: 65 }
      };
    } catch {
      return { siteId: 'plant-1', role: 'supervisor', jobs: [], adHocTasks: [], verifiedRuns: {}, alertStatuses: {}, planEnabled: {}, roiConfig: { factor: 1.0, hourlyWage: 65 } };
    }
  }
  function saveState(patch) {
    const curr = loadState();
    const next = {
      siteId: patch.siteId ?? curr.siteId,
      role: patch.role ?? curr.role,
      jobs: patch.jobs ?? curr.jobs,
      adHocTasks: patch.adHocTasks ?? curr.adHocTasks,
      verifiedRuns: { ...curr.verifiedRuns, ...(patch.verifiedRuns || {}) },
      drill: patch.drill ?? curr.drill,
      alertStatuses: { ...curr.alertStatuses, ...(patch.alertStatuses || {}) },
      planEnabled: { ...curr.planEnabled, ...(patch.planEnabled || {}) },
      roiConfig: patch.roiConfig ? { ...curr.roiConfig, ...patch.roiConfig } : curr.roiConfig
    };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
    return next;
  }

  // A single local demo snapshot. Only recorded executions can contribute to completion.
  const pad = n => String(n).padStart(2,'0');
  const local = new Date();
  const today = [local.getFullYear(),pad(local.getMonth()+1),pad(local.getDate())].join('-');
  const asOf = '16:30';
  const shiftDay = (date,n) => new Date(Date.parse(date+'T00:00:00Z')+n*86400000).toISOString().slice(0,10);
  const sec = t => t.split(':').reduce((v,x,i)=>v+Number(x)*[3600,60,1][i],0);
  const clock = n => [Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(pad).join(':');
  const pct = (a,b) => b ? Number((100*a/b).toFixed(1)) : 0;
  const runKey = (date,plan,time) => date+'|'+plan+'|'+time;
  const byKey = new Map();
  const archive = new Map();
  const scene = ['substation','roadway','workshop','warehouse','assembly','warehouse'];
  const dateCode = date => date.replaceAll('-','');
  // Retain the authored evidence and create a unique link for each dated run.
  const manual = executionRecords.find(r=>r.execType==='临时任务');
  const samplePlans = [...patrolPlans, {
    ...patrolPlans[4],id:'TEMP-A1',name:manual.planName,zoneName:manual.zoneName,
    times:[manual.startTime],points:manual.totalPoints,loopCount:1,algos:manual.pointResults.map(p=>p.algo),
    schedule:'单次临时巡检 · '+manual.startTime
  }];
  const dayAlerts = defaultAlerts.map(a=>({...a,date:today,id:a.id.replace('20261227',dateCode(today))}));
  const alarmByPlan = ['01','02','04','03'];
  const currentTimes = ['16:10','16:15','15:20','15:55'];
  const lanes = samplePlans.map(p=>({...p,key:p.id}));
  const authored = new Map(executionRecords.map(r=>[(r===manual?'TEMP-A1':r.planId)+r.startTime,r]));
  function buildRun(date,p,time,index,seed){
    const current=date===today;
    const sample=current && authored.get(p.id+time);
    const running=current && index<2 && time===currentTimes[index];
    const interrupted=current ? index===5 && time==='16:00' : seed%53===0;
    const total=p.points;
    const done=running ? (index===0?21:11) : interrupted ? Math.floor(total*.42) : total;
    const status=running?'进行中':interrupted?'已中断':'已完成';
    const start=sec(time);
    const seconds=running ? sec(asOf)-start : interrupted ? 908 : sample ? sec('00:'+sample.videoLen) : 1020+seed%510;
    const id=sample ? sample.id.replace('20261227',dateCode(date)) : 'EX-'+dateCode(date)+'-'+p.id+'-'+time.replace(':','');
    const alarm=index<4 && !interrupted && (current ? time===currentTimes[index] :
      seed%17===0 && (seed%5!==0 || date>=shiftDay(today,-6)));
    const source=alarm && dayAlerts.find(a=>a.id.endsWith('-'+alarmByPlan[index]));
    const alarmId=alarm ? (current?source.id:'AL-'+id) : null;
    const ref=sample || executionRecords.find(r=>r.planId===p.id && r.execType==='定时任务');
    let points=(ref?.pointResults||[]).filter(pt=>pt.state==='done').map((pt,i)=>{
      const hit=alarm && (index===1?pt.id==='PT-G104':!pt.ok);
      const offset=hit && current ? sec(source.time)-start :
        sample ? sec(pt.time)-start : Math.floor(seconds*(i+1)/(ref.pointResults.length+1));
      const value=hit ? (index===1?'叉车占道':pt.value) : pt.ok ? pt.value : '巡检识别正常';
      return {...pt,ok:!hit,alertId:hit?alarmId:null,time:clock(start+offset),offsetPct:100*offset/seconds,
        value,shortVal:value,irLabel:value};
    });
    if(!points.length)points=[{id:'PT-H102',point:'H1-02 西侧防爆门',algo:'明火烟雾',ok:true,
      value:'未检出烟火',shortVal:'正常',state:'done',time:clock(start+180),offsetPct:18000/seconds,sceneType:'warehouse'}];
    if(interrupted) points=points.slice(0,2);
    const run={id,date,laneKey:p.id,planId:p.id,planName:p.name,execType:p.id==='TEMP-A1'?'临时任务':'定时任务',
      robotId:p.robotId,robotName:p.robotName,mapName:p.mapName,zoneName:p.zoneName,zoneId:p.zoneId,
      startTime:time,endTime:running?'进行中':clock(start+seconds).slice(0,5),seconds,
      duration:Math.floor(seconds/60)+'分'+pad(seconds%60)+'秒',status,totalPoints:total,donePoints:done,
      missedPoints:total-done,pointsDone:done+' / '+total,normalCount:done-Number(alarm),alertCount:Number(alarm),
      videoLen:clock(seconds).slice(3),videoFile:p.robotId+'_'+dateCode(date)+'_'+time.replace(':','')+'.mp4',
      videoSize:Math.round(seconds*.32)+' MB',videoScene:scene[index]||'assembly',pointResults:points,
      km:Number((seconds*.00045).toFixed(2)),alertId:alarmId};
    if(alarm){
      const point=points.find(pt=>!pt.ok);
      const a=current?source:{...source,id:alarmId,date,time:point.time,status:'confirmed',statusLabel:'正报',
        timeline:[{time:point.time,text:'历史巡检已复核',done:true}],linkage:[]};
      Object.assign(a,{runId:id,pointId:point.id,offsetPct:point.offsetPct});
      archive.set(a.id,a);
    }
    return run;
  }
  const seededDays=new Map();
  function seeded(date){
    if(seededDays.has(date))return seededDays.get(date);
    const records=[];
    if(date<=today && date>=shiftDay(today,-89)){
      samplePlans.forEach((p,i)=>{
        if(i===6 && date!==today)return;
        p.times.forEach((time,j)=>{
          if(date===today && time>asOf)return;
          const seed=Math.floor(Date.parse(date)/86400000)*7+i*31+j*13;
          const r=buildRun(date,p,time,i,seed);
          byKey.set(runKey(date,p.id,time),r);
          records.push(r);
        });
      });
    }
    records.sort((a,b)=>a.startTime.localeCompare(b.startTime));
    seededDays.set(date,records);
    return records;
  }
  function runsFor(days=7,end=today){
    return Array.from({length:days},(_,i)=>seeded(shiftDay(end,i-days+1))).flat();
  }
  function getSlots(date){
    const st=loadState();
    seeded(date);
    const slots=[];
    const add=(plan,time,kind)=>{
      const r=byKey.get(runKey(date,plan.id,time));
      const state=r ? ({'进行中':'running','已完成':'done','已中断':'paused'})[r.status] :
        date+' '+time<=today+' '+asOf?'missed':'scheduled';
      slots.push({key:plan.id+'|'+time,planId:plan.id,plan,kind,time,date,state,
        progress:r?Math.round(100*r.donePoints/r.totalPoints):0,runId:r?.id,
        alertCount:r?.alertCount||0,normalCount:r?.normalCount||0});
    };
    getPlans().forEach(p=>{
      if(p.repeat==='weekly' && !p.weekDays.includes(new Date(date+'T00:00:00Z').getUTCDay()||7))return;
      if(date<shiftDay(today,-89))return;
      for(const time of p.times){
        if(!p.enabled && date+' '+time>today+' '+asOf)continue;
        add(p,time,'periodic');
      }
    });
    if(date===today)add(samplePlans[6],manual.startTime,'single');
    for(const p of st.adHocTasks)if(p.date===date)add(p,p.time,'single');
    return slots.sort((a,b)=>a.time.localeCompare(b.time));
  }
  function summarize(records){
    const done=records.filter(r=>r.status==='已完成').length;
    const running=records.filter(r=>r.status==='进行中').length;
    const sum=k=>records.reduce((n,r)=>n+r[k],0);
    return {total:records.length,done,running,interrupted:records.length-done-running,
      rate:pct(done,records.length),alerts:sum('alertCount'),points:sum('donePoints'),
      hours:Number((sum('seconds')/3600).toFixed(1)),km:Number(sum('km').toFixed(1))};
  }
  const currentRuns=seeded(today);
  robots.forEach(r=>{
    const records=currentRuns.filter(x=>x.robotId===r.id);
    const last=records.at(-1);
    r.todayRounds=records.length;
    r.todayKm=summarize(records).km;
    if(last){
      r.taskProgress=Math.round(100*last.donePoints/last.totalPoints);
      if(r.status!=='charging')r.taskName=last.planName+' · '+last.status;
      if(last.status==='已完成' && r.status!=='charging'){
        r.status='idle';r.statusText='待命';r.speed='0.0 m/s';
      }
    }
    if(r.activeAlertId)r.activeAlertId=r.activeAlertId.replace('20261227',dateCode(today));
  });
  // The dashboard and per-day drawer use the whole day's schedule as denominator.
  function overviewStats(){
    const day=summarize(currentRuns);
    const total=getSlots(today).length;
    const month=summarize(runsFor(30));
    return {robotsTotal:robots.length,robotsOnline:robots.filter(r=>r.status!=='offline').length,
      robotsCharging:robots.filter(r=>r.status==='charging').length,robotsPatrolling:day.running,
      patrolRate:pct(day.done,total),roundsDone:day.done,roundsPlanned:total,runHours30d:month.hours,
      inspectionAlerts:month.alerts,mileageKm:month.km};
  }
  Object.assign(sites[0].kpis,overviewStats());
  function getAlerts(date=today){
    seeded(date);
    const st=loadState();
    const list=date===today ? [...dayAlerts] : [...archive.values()].filter(a=>a.date===date);
    if(date===today && st.drill && (!st.drill.date||st.drill.date===today))list.unshift(st.drill);
    return list.map(a=>({...a,...st.alertStatuses[a.id]}));
  }
  function alarmsFor(records){
    const st=loadState();
    return records.filter(r=>r.alertId).map(r=>({...archive.get(r.alertId),...st.alertStatuses[r.alertId]}));
  }

  function getPlans() {
    const st = loadState();
    return patrolPlans.map(p => ({
      ...p,
      enabled: st.planEnabled[p.id] !== undefined ? st.planEnabled[p.id] : p.enabled
    }));
  }

  function levelBadgeClass(level) {
    if (level === '紧急') return 'danger';
    if (level === '警告') return 'warning';
    return 'info';
  }

  return {
    sites, roles, overviewStats,
    zones,
    robots,
    executionRecords:currentRuns, today, asOf, shiftDay, runsFor, summarize, getSlots, lanes, alarmsFor, pct,
    pointHistories,
    weeklyTrend,
    thermalSeries,
    presetVoices,
    loadState,
    saveState,
    getAlerts,
    getPlans,
    levelBadgeClass
  };
})();
