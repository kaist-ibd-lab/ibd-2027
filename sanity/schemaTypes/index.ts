import type { SchemaTypeDefinition } from "sanity";
import { blockContent } from "./blockContent";
import { person } from "./person";
import { research } from "./research";
import { publication } from "./publication";
import { post } from "./post";
import { video } from "./video";
import { siteSettings } from "./siteSettings";

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettings,
  post,
  research,
  person,
  publication,
  video,
  blockContent,
];
