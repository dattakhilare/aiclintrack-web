import Hero from '@/sections/Hero';
import Modules from '@/sections/Modules';
import AILayer from '@/sections/AILayer';
import Compliance from '@/sections/Compliance';
import GlobalExecution from '@/sections/GlobalExecution';
import Infrastructure from '@/sections/Infrastructure';
import PreviewStrip from '@/sections/PreviewStrip';
import FinalCTA from '@/sections/FinalCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <Modules />
      <AILayer />
      <Compliance />
      <GlobalExecution />
      <Infrastructure />
      <PreviewStrip />
      <FinalCTA />
    </>
  );
}
