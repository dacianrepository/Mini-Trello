import { Stack, Text } from "@mantine/core";

// Fiecare board primește o culoare fixă, aleasă după id.
const BOARD_COLORS = ["#1F7A74", "#2F55D4", "#7A3E8C", "#9A6312", "#4C7A34"];

function BoardCard({ board }) {
  const color = BOARD_COLORS[(board.id - 1) % BOARD_COLORS.length];

  return (
    <Stack
      justify="flex-end"
      gap={2}
      mih={150}
      p="lg"
      bg={color}
      bdrs="md"
      c="white"
    >
      <Text fw={700} fz="lg" lh={1.2}>
        {board.name}
      </Text>

      <Text size="sm" lineClamp={2} fs={board.description ? undefined : "italic"}>
        {board.description || "No description yet"}
      </Text>
    </Stack>
  );
}

export default BoardCard;
