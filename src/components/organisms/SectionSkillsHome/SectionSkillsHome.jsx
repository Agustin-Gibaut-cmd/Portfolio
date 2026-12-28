import React from 'react'
import { IconItemSkillsStyles, ListSkillsHomeIconsStyles, SectionSkillsContainerStyles } from './SectionSkillsHomeStyles'
import TitleSections from '../../atoms/TitleSections/TitleSections'
import { FaReact, FaNodeJs, FaGitAlt, FaGithub } from 'react-icons/fa';
import {
  SiRedux, SiJavascript, SiTypescript, SiTailwindcss, SiExpress, SiPostgresql, SiMongodb
} from 'react-icons/si';

const SectionSkillsHome = () => {
  return (
    <SectionSkillsContainerStyles>
      <TitleSections title={'Tech stack'} />
      <ListSkillsHomeIconsStyles>
        <IconItemSkillsStyles>
          <p>React</p>
          <FaReact className='iconSkill' />
        </IconItemSkillsStyles>
        <IconItemSkillsStyles>
          <p>Redux</p>
          <SiRedux className='iconSkill' />
        </IconItemSkillsStyles>
        <IconItemSkillsStyles>
          <p>JavaScript</p>
          <SiJavascript className='iconSkill' />
        </IconItemSkillsStyles>
        <IconItemSkillsStyles>
          <p>TypeScript</p>
          <SiTypescript className='iconSkill' />
        </IconItemSkillsStyles>
        <IconItemSkillsStyles>
          <p>Tailwind CSS</p>
          <SiTailwindcss className='iconSkill' />
        </IconItemSkillsStyles>
        <IconItemSkillsStyles>
          <p>Node.js</p>
          <FaNodeJs className='iconSkill' />
        </IconItemSkillsStyles>
        <IconItemSkillsStyles>
          <p>Express</p>
          <SiExpress className='iconSkill' />
        </IconItemSkillsStyles>
        <IconItemSkillsStyles>
          <p>PostgreSQL</p>
          <SiPostgresql className='iconSkill' />
        </IconItemSkillsStyles>
        <IconItemSkillsStyles>
          <p>MongoDB</p>
          <SiMongodb className='iconSkill' />
        </IconItemSkillsStyles>
        <IconItemSkillsStyles>
          <p>Git</p>
          <FaGitAlt className='iconSkill' />
        </IconItemSkillsStyles>
        <IconItemSkillsStyles>
          <p>GitHub</p>
          <FaGithub className='iconSkill' />
        </IconItemSkillsStyles>
      </ListSkillsHomeIconsStyles>
    </SectionSkillsContainerStyles>
  )
}

export default SectionSkillsHome
