// Page sections, top to bottom. Each section is { id, render() => html, init?() }.
// To add a section: create src/sections/<name>.js and add it to this list.
import hero from './hero.js';
import about from './about.js';
import experience from './experience.js';
import projects from './projects.js';
import creative from './creative.js';
import skills from './skills.js';
import contact from './contact.js';

export const sections = [hero, about, experience, projects, creative, skills, contact];
