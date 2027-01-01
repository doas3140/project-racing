import * as map from '../../map/api.ts'

// The middle of the line in circuit.png, in pixels. It starts at the start line on the long straight and goes right.
// The sharp corner at the top left is a little rounder than drawn, so a car fits around it.
const DRAWN = [
  [880, 310], [980, 312], [1050, 314], [1108, 320], [1136, 343], [1147, 385], [1163, 411], [1190, 412], [1212, 386], [1232, 352],
  [1262, 339], [1295, 352], [1316, 385], [1325, 435], [1325, 495], [1308, 525], [1275, 531], [1215, 521], [1142, 521], [1116, 494],
  [1098, 471], [1074, 468], [1055, 487], [1060, 511], [1078, 537], [1075, 571], [1050, 581], [1025, 558], [1013, 525], [1010, 490],
  [988, 476], [950, 480], [905, 488], [881, 484], [875, 460], [858, 444], [828, 444], [815, 463], [815, 515], [800, 536],
  [765, 539], [738, 512], [737, 480], [745, 440], [752, 402], [775, 391], [818, 390], [835, 374], [826, 352], [804, 342],
  [780, 341], [765, 326], [774, 311], [800, 309],
] as const

const PIT_LANE = { from: -95, to: 110, entry: [-90, -35], lane: 8.7, box: 10.4, boxes: [34, 20, 48, 62, 76] } as const

export const create = () => map.build(DRAWN, { scale: 1.2, halfWidth: 7, wall: 12, smoothing: 300, pitLane: PIT_LANE })
