// Page sections, top to bottom. Each section is { id, render() => html, init?() }.
// To add a section: create src/sections/<name>.js and add it to this list.
import hero from './hero.js';
import projects, { moreWork } from './projects.js';
import experience from './experience.js';
import cloud from './cloud.js';
import about from './about.js';
import skills from './skills.js';
import contact from './contact.js';

export const sections = [hero, projects, experience, cloud, moreWork, about, skills, contact];
