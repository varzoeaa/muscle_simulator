import type { MotionDefinition } from '../../types';
import { motions as pectoralisMajorMotions } from './pectoralisMajorMotions';
import { pectoralisMinorMotions } from './pectoralisMinorMotions';
import { subclaviusMotions } from './subclaviusMotions';
import { serratusAnteriorMotions } from './serratusAnteriorMotions';
import { trapeziusMotions } from './trapeziusMotions';
import { levatorScapulaeMotions } from './levatorScapulaeMotions';

/** Minden izom mozgásanimációja. */
export const motions: MotionDefinition[] = [...pectoralisMajorMotions, ...pectoralisMinorMotions, ...subclaviusMotions, ...serratusAnteriorMotions, ...trapeziusMotions, ...levatorScapulaeMotions];
export const motionById = (id: string | undefined) => motions.find((m) => m.id === id);
