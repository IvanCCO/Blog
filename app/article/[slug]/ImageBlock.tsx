import { formatUrlArticle } from "@/app/_lib/formatUrl";
import { Image, VStack } from "@chakra-ui/react";

export function ImageBlock({
  imagePath,
  imageAlt,
}: {
  imagePath: string;
  imageAlt: string;
}) {
  return (
    <VStack spacing={1} p={0}>
      <Image
        src={formatUrlArticle(imagePath)}
        alt={imageAlt}
        objectFit="cover"
        fallbackStrategy={"onError"}
        borderRadius="lg"
      />
    </VStack>
  );
}
