import SectionTop from '../../components/organisms/SectionTop/SectionTop'
import SectionExperience from '../../components/organisms/SectionExperience/SectionExperience'
import SectionGeneric from '../../components/molecules/SectionGeneric/SectionGeneric';
import SectionSkillsHome from '../../components/organisms/SectionSkillsHome/SectionSkillsHome';

const Home = () => {
  return (
    <>
      <SectionTop />
      <SectionExperience />
      <SectionGeneric>
        <SectionSkillsHome />
      </SectionGeneric>
    </>
  )
}

export default Home
