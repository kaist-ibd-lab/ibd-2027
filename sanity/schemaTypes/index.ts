import type { SchemaTypeDefinition } from "sanity";
import { project } from "./project";
import { research } from "./research";
import { person } from "./person";
import { collaborator } from "./collaborator";

export const schemaTypes: SchemaTypeDefinition[] = [project, research, person, collaborator];
