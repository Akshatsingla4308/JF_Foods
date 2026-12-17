import { PageHeading, Button } from "@/components/ui";
export default function NotFound() {
  return (
    <>
      <PageHeading
        eyebrow="PAGE NOT FOUND"
        title="Let’s find your way back."
        description="The page may have moved. Explore the product collection or contact our team for help."
      />
      <div className="wrap actions" style={{ paddingBottom: 80 }}>
        <Button href="/products">Explore products</Button>
        <Button href="/" secondary>
          Back to home
        </Button>
      </div>
    </>
  );
}
