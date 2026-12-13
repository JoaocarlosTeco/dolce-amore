import { gallery } from "./gallery";
import { home } from "./home";
import { member } from "./member";
import { moment } from "./moment";
import { repertoireGroup } from "./repertoireGroup";
import { siteSettings } from "./siteSettings";
import { testimonial } from "./testimonial";
import { video } from "./video";

export const schemaTypes = [siteSettings, home, member, moment, gallery, video, repertoireGroup, testimonial];

/** Documentos únicos: não dá para criar um segundo nem apagar. */
export const singletons = new Set(["siteSettings", "home", "gallery"]);
