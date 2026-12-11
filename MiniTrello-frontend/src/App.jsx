import { Title, Text, Button, Stack, Container } from "@mantine/core";

function App() {
  return (
    <Container size={500}>
      <Stack>
        <Title order={1}>Mini Trello</Title>
        <Text size={16}>My Boards</Text>

        <Button>New Board</Button>
      </Stack>
    </Container>
  );
}

export default App;
