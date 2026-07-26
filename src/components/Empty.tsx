import Container from "./Container";
import { ThemedText } from "./themed-text";

type Props = {
  title?: string;
  description?: string;
};
const Empty = ({ title, description }: Props) => {
  return (
    <Container className="px-5 flex-1 justify-center items-center gap-4">
      {title && (
        <ThemedText className="font-archivoBold text-xl">{title}</ThemedText>
      )}
      {description && (
        <ThemedText className="font-archivoRegular text-sm text-center text-custom_charcoal">
          {description}
        </ThemedText>
      )}
    </Container>
  );
};

export default Empty;
