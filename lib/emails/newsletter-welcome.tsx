import { Html, Head, Body, Container, Heading, Text } from "@react-email/components";

export default function NewsletterWelcomeEmail() {
  return (
    <Html>
      <Head />
      <Body style={{ fontFamily: "sans-serif", backgroundColor: "#f4f4f5", padding: "24px" }}>
        <Container style={{ backgroundColor: "#ffffff", borderRadius: "12px", padding: "32px" }}>
          <Heading as="h2">You&apos;re on the list.</Heading>
          <Text>
            Thanks for subscribing to the Digonto Nexus newsletter — expect practical notes on AI engineering,
            not noise.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
