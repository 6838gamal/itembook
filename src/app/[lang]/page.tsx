import { FeaturesSection } from "@/components/landing/features-section";
import { HeroSection } from "@/components/landing/hero-section";
import { getDictionary } from "@/lib/dictionary";

export default async function Home({ params: { lang } }: { params: { lang: string }}) {
  const dictionary = await getDictionary(lang);
  return (
    <>
      <HeroSection dictionary={dictionary.hero} lang={lang}/>
      <FeaturesSection dictionary={dictionary.features} />
    </>
  );
}
