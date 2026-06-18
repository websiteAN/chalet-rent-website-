import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

type ChaletDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ChaletDetailPage({ params }: ChaletDetailPageProps) {
  const { slug } = await params;

  return (
    <Container className="py-20">
      <SectionHeader eyebrow="Chalet" title={`Chalet detail: ${slug}`} />
    </Container>
  );
}
