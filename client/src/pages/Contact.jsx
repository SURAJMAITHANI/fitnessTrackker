import React, { useState } from "react";
import styled from "styled-components";
import TextInput from "../components/TextInput";
import Button from "../components/Button";
import { EmailRounded, LocationOnRounded, PhoneRounded } from "@mui/icons-material";

const Container = styled.div`
  flex: 1;
  height: 100%;
  display: flex;
  justify-content: center;
  padding: 22px 0;
  overflow-y: scroll;
`;

const Wrapper = styled.div`
  flex: 1;
  max-width: 1000px;
  display: flex;
  gap: 32px;
  padding: 0 16px;
  margin-bottom: 80px;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const Left = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Right = styled.div`
  flex: 1;
  padding: 28px;
  border: 1px solid ${({ theme }) => theme.text_primary + 20};
  border-radius: 14px;
  box-shadow: 1px 6px 20px 0px ${({ theme }) => theme.primary + 15};
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Title = styled.div`
  font-size: 22px;
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
`;

const InfoCard = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  border: 1px solid ${({ theme }) => theme.text_primary + 15};
  border-radius: 12px;
`;

const InfoText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const InfoLabel = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.text_secondry};
`;

const InfoValue = styled.span`
  font-size: 15px;
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
`;

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    if (!name || !email || !message) {
      alert("Please fill in all fields");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      alert("Thank you! Your message has been sent. We'll get back to you soon.");
      setName("");
      setEmail("");
      setMessage("");
      setLoading(false);
    }, 800);
  };

  return (
    <Container>
      <Wrapper>
        <Left>
          <Title>Contact Us</Title>
          <InfoCard>
            <EmailRounded color="primary" />
            <InfoText>
              <InfoLabel>Email</InfoLabel>
              <InfoValue>support@fittrack.com</InfoValue>
            </InfoText>
          </InfoCard>
          <InfoCard>
            <PhoneRounded color="primary" />
            <InfoText>
              <InfoLabel>Phone</InfoLabel>
              <InfoValue>+91 6397709390</InfoValue>
            </InfoText>
          </InfoCard>
          <InfoCard>
            <LocationOnRounded color="primary" />
            <InfoText>
              <InfoLabel>Address</InfoLabel>
              <InfoValue>Almora, Uttarakhand, India</InfoValue>
            </InfoText>
          </InfoCard>
        </Left>
        <Right>
          <Title>Send a Message</Title>
          <TextInput
            label="Your Name"
            placeholder="Enter your name"
            value={name}
            handelChange={(e) => setName(e.target.value)}
          />
          <TextInput
            label="Email Address"
            placeholder="Enter your email"
            value={email}
            handelChange={(e) => setEmail(e.target.value)}
          />
          <TextInput
            label="Message"
            placeholder="How can we help you?"
            textArea
            rows={5}
            value={message}
            handelChange={(e) => setMessage(e.target.value)}
          />
          <Button
            text="Send Message"
            onClick={handleSubmit}
            isLoading={loading}
            full
          />
        </Right>
      </Wrapper>
    </Container>
  );
};

export default Contact;
