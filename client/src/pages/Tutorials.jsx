import React from "react";
import styled from "styled-components";
import { PlayCircleOutlineRounded, CloseRounded } from "@mui/icons-material";
import { tutorials } from "../utils/data";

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
  max-width: 1400px;
  display: flex;
  flex-direction: column;
  gap: 22px;
  padding: 0 16px;
`;

const Title = styled.div`
  font-size: 22px;
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 80px;
`;

const Card = styled.div`
  padding: 24px;
  border: 1px solid ${({ theme }) => theme.text_primary + 20};
  border-radius: 14px;
  box-shadow: 1px 6px 20px 0px ${({ theme }) => theme.primary + 15};
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: transform 0.2s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
  }
`;

const Category = styled.span`
  width: fit-content;
  font-size: 12px;
  color: ${({ theme }) => theme.primary};
  font-weight: 600;
  background: ${({ theme }) => theme.primary + 15};
  padding: 4px 10px;
  border-radius: 8px;
`;

const CardTitle = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const Meta = styled.div`
  display: flex;
  gap: 12px;
  font-size: 13px;
  color: ${({ theme }) => theme.text_secondry};
`;

const Desc = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondry};
  line-height: 1.5;
  margin: 0;
`;

const WatchBtn = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  color: ${({ theme }) => theme.primary};
  font-weight: 600;
  font-size: 14px;
`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 20px;
`;

const Modal = styled.div`
  background: ${({ theme }) => theme.bg};
  border-radius: 16px;
  max-width: 720px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  padding: 28px;
  position: relative;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.text_primary};
  display: flex;
  align-items: center;
  padding: 4px;
`;

const ModalTitle = styled.h2`
  font-size: 22px;
  color: ${({ theme }) => theme.text_primary};
  margin: 0 0 8px 0;
`;

const VideoFrame = styled.div`
  position: relative;
  width: 100%;
  padding-bottom: 56.25%;
  height: 0;
  margin: 16px 0;
  border-radius: 12px;
  overflow: hidden;
  background: #000;

  iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: none;
  }
`;

const StepsTitle = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin: 16px 0 8px;
`;

const StepList = styled.ol`
  margin: 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const StepItem = styled.li`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondry};
  line-height: 1.5;
`;

const Tutorials = () => {
  const [selected, setSelected] = React.useState(null);

  return (
    <Container>
      <Wrapper>
        <Title>Workout Tutorials</Title>
        <Grid>
          {tutorials.map((item) => (
            <Card key={item.id} onClick={() => setSelected(item)}>
              <Category>{item.category}</Category>
              <CardTitle>{item.title}</CardTitle>
              <Meta>
                <span>{item.duration}</span>
                <span>•</span>
                <span>{item.level}</span>
              </Meta>
              <Desc>{item.desc}</Desc>
              <WatchBtn>
                <PlayCircleOutlineRounded fontSize="small" />
                Watch Tutorial
              </WatchBtn>
            </Card>
          ))}
        </Grid>
      </Wrapper>

      {selected && (
        <Overlay onClick={() => setSelected(null)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <CloseBtn onClick={() => setSelected(null)}>
              <CloseRounded />
            </CloseBtn>
            <Category>{selected.category}</Category>
            <ModalTitle>{selected.title}</ModalTitle>
            <Meta>
              <span>{selected.duration}</span>
              <span>•</span>
              <span>{selected.level}</span>
            </Meta>
            <VideoFrame>
              <iframe
                key={selected.videoId}
                src={`https://www.youtube.com/embed/${selected.videoId}?autoplay=1&rel=0&modestbranding=1`}
                title={selected.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </VideoFrame>
            <Desc>{selected.desc}</Desc>
            <StepsTitle>Step-by-Step Guide</StepsTitle>
            <StepList>
              {selected.steps.map((step, i) => (
                <StepItem key={i}>{step}</StepItem>
              ))}
            </StepList>
          </Modal>
        </Overlay>
      )}
    </Container>
  );
};

export default Tutorials;
