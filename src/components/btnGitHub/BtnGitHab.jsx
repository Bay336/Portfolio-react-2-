import { useParams } from 'react-router-dom';

import './BtnGitHub.scss'


const gitHub = [
{
  id: 1,
  slug: 'landing-pages',
  githubUrl: 'https://github.com',
},
{
  id: 2,
  slug: 'detail',
  githubUrl: 'https://github.com',
},
{
  id: 3,
  slug: 'platform',
  
},
{
  id: 4,
  slug: 'medio',
},


];


const BtnGitHub = () => {
  const { slug } = useParams();
  const project = gitHub.find((p) => p.slug === slug);

  if (!project?.githubUrl) return null;

  return (
    <a
      href={project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="projects__hero-btnSecondary"
    >
      Исходный код GitHub
    </a>
  );
};

 
export default BtnGitHub;