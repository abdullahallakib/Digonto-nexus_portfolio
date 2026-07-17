import { Html, Head, Body, Container, Heading, Text, Section } from "@react-email/components";

interface Props {
  name: string;
  email: string;
  company?: string;
  message: string;
}

export default function ContactReceivedEmail({ name, email, company, message }: Props) {
  return (
    <Html>
      <Head />
      <Body style={{ fontFamily: "sans-serif", backgroundColor: "#f4f4f5", padding: "24px" }}>
        <Container style={{ backgroundColor: "#ffffff", borderRadius: "12px", padding: "32px" }}>
          <Heading as="h2">New contact form submission</Heading>
          <Section>
            <Text><strong>Name:</strong> {name}</Text>
            <Text><strong>Email:</strong> {email}</Text>
            {company && <Text><strong>Company:</strong> {company}</Text>}
            <Text><strong>Message:</strong></Text>
            <Text>{message}</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
