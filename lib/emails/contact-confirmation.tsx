import { Html, Head, Body, Container, Heading, Text } from "@react-email/components";

export default function ContactConfirmationEmail({ name }: { name: string }) {
  return (
    <Html>
      <Head />
      <Body style={{ fontFamily: "sans-serif", backgroundColor: "#f4f4f5", padding: "24px" }}>
        <Container style={{ backgroundColor: "#ffffff", borderRadius: "12px", padding: "32px" }}>
          <Heading as="h2">Thanks for reaching out, {name.split(" ")[0]}.</Heading>
          <Text>
            We&apos;ve received your message and someone from our team will follow up within one business day.
          </Text>
          <Text>— The Digonto Nexus Team</Text>
        </Container>
      </Body>
    </Html>
  );
}
