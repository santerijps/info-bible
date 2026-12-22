import type { Scene } from "../types.ts";
import { scenes as john } from "./john.ts";
import { scenes as luke } from "./luke.ts";
import { scenes as mark } from "./mark.ts";
import { scenes as matthew } from "./matthew.ts";

/** Each book's scenes, in the order of GOSPELS. */
export const scenesByBook: readonly Scene[][] = [matthew, mark, luke, john];
