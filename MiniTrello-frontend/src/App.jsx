import { useState } from "react";
import {
  Box,
  Title,
  Text,
  Group,
  Container,
  SimpleGrid,
  UnstyledButton,
} from "@mantine/core";

import BoardCard from "./components/BoardCard";

const initialBoards = [
  { id: 1, name: "B1", description: "board1" },
  { id: 2, name: "B2", description: "board2" },
  { id: 3, name: "B3", description: "board3" },
  { id: 4, name: "B4", description: null },
];

function App() {
  const [boards, setBoards] = useState(initialBoards);

  const onClickNewBoard = () => {
    setBoards((previousState) => {
      const id =
        previousState.length === 0
          ? 1
          : Math.max(...previousState.map((board) => board.id)) + 1;
      return [...previousState, { id, name: `Board ${id}`, description: null }];
    });
  };

  return (
    <Box bg="#F3F5F8" mih="100vh" c="black">
      <Container size="lg" py={48}>
        <Text fw={700} size="md" mb={40}>
          Mini Trello
        </Text>

        <Group justify="space-between" align="baseline" mb="xl">
          <Title order={1} fz="xl" lts={-1}>
            Your boards
          </Title>
          <Text c="dimmed" size="sm">
            {boards.length} boards
          </Text>
        </Group>

        <SimpleGrid minColWidth="220px" spacing="md" verticalSpacing="md">
          {boards.map((board) => (
            <BoardCard key={board.id} board={board} />
          ))}

          <UnstyledButton
            mih={150}
            bdrs="md"
            bd="2px dashed #B4BCC8"
            c="dimmed"
            fw={500}
            ta="center"
            onClick={onClickNewBoard}
          >
            New board
          </UnstyledButton>
        </SimpleGrid>
      </Container>
    </Box>
  );
}

export default App;
