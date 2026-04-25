import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import Features from '../components/Features'
import ExtensionDemo from '../components/ExtensionDemo'
import DocsPreview from '../components/DocsPreview'
import PromptExamples from '../components/PromptExamples'
import PromptRules from '../components/PromptRules'
import Architecture from '../components/Architecture'
import TechStack from '../components/TechStack'
import Security from '../components/Security'
import Roadmap from '../components/Roadmap'
import Download from '../components/Download'
import Contact from '../components/Contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Features />
      <ExtensionDemo />
      <DocsPreview />
      <PromptExamples />
      <PromptRules />
      <Architecture />
      <TechStack />
      <Security />
      <Roadmap />
      <Download />
      <Contact />
    </>
  )
}
