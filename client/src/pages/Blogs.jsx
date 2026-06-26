import React from "react";
import styled from "styled-components";
import { ArrowBackRounded } from "@mui/icons-material";
import { blogs } from "../utils/data";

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
  max-width: 900px;
  display: flex;
  flex-direction: column;
  gap: 22px;
  padding: 0 16px;
  margin-bottom: 80px;
`;

const Title = styled.div`
  font-size: 22px;
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
`;

const Card = styled.article`
  padding: 28px;
  border: 1px solid ${({ theme }) => theme.text_primary + 20};
  border-radius: 14px;
  box-shadow: 1px 6px 20px 0px ${({ theme }) => theme.primary + 15};
  display: flex;
  flex-direction: column;
  gap: 10px;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

const CardTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
`;

const Meta = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.text_secondry};
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

const Excerpt = styled.p`
  font-size: 15px;
  color: ${({ theme }) => theme.text_secondry};
  line-height: 1.6;
  margin: 0;
`;

const ReadMore = styled.span`
  color: ${({ theme }) => theme.primary};
  font-weight: 600;
  font-size: 14px;
`;

const DetailView = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const BackBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  color: ${({ theme }) => theme.primary};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  width: fit-content;
  font-family: inherit;
`;

const ArticleBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Paragraph = styled.p`
  font-size: 15px;
  color: ${({ theme }) => theme.text_secondry};
  line-height: 1.8;
  margin: 0;
`;

const Blogs = () => {
  const [selected, setSelected] = React.useState(null);

  if (selected) {
    return (
      <Container>
        <Wrapper>
          <BackBtn onClick={() => setSelected(null)}>
            <ArrowBackRounded fontSize="small" />
            Back to all blogs
          </BackBtn>
          <DetailView>
            <CardTitle>{selected.title}</CardTitle>
            <Meta>
              <span>{selected.author}</span>
              <span>•</span>
              <span>{selected.date}</span>
              <span>•</span>
              <span>{selected.readTime}</span>
            </Meta>
            <ArticleBody>
              {selected.content.map((para, i) => (
                <Paragraph key={i}>{para}</Paragraph>
              ))}
            </ArticleBody>
          </DetailView>
        </Wrapper>
      </Container>
    );
  }

  return (
    <Container>
      <Wrapper>
        <Title>Fitness Blogs</Title>
        {blogs.map((blog) => (
          <Card key={blog.id} onClick={() => setSelected(blog)}>
            <CardTitle>{blog.title}</CardTitle>
            <Meta>
              <span>{blog.author}</span>
              <span>•</span>
              <span>{blog.date}</span>
              <span>•</span>
              <span>{blog.readTime}</span>
            </Meta>
            <Excerpt>{blog.excerpt}</Excerpt>
            <ReadMore>Read more →</ReadMore>
          </Card>
        ))}
      </Wrapper>
    </Container>
  );
};

export default Blogs;
