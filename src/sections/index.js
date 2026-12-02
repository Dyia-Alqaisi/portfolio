// Page sections, top to bottom. Each section is { id, render() => html, init?() }.
// To add a section: create src/sections/<name>.js and add it to this list.
import hero from './hero.js';
import experience from './experience.js';
import projects, { moreWork } from './projects.js';
import cloud from './cloud.js';
import skills from './skills.js';
import about from './about.js';
import contact from './contact.js';

export const sections = [hero, experience, projects, cloud, moreWork, skills, about, contact];
