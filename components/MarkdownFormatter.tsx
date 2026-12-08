import styles from "./MarkdownFormatter.module.css";
import { HoverPreviewLink } from "./ui/hover-preview";
import { getLinkPreview } from "@/app/_data/links";
import type { Root } from "mdast";
import {
  Center,
  Image,
  Table,
  TableContainer,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  Text,
  AspectRatio,
} from "@chakra-ui/react";
import Markdown from "react-markdown";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";
import javascript from "react-syntax-highlighter/dist/esm/languages/prism/javascript";
import python from "react-syntax-highlighter/dist/esm/languages/prism/python";
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";
import css from "react-syntax-highlighter/dist/esm/languages/prism/css";
import { gruvboxDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import remarkGfm from "remark-gfm";
import remarkCallout from "@r4ai/remark-callout"
import remarkToc from "remark-toc";
import { penColors } from "@/app/_data/palette";

// Só as linguagens que um post pode usar; o Prism completo pesa ~275 KB e nenhum post usa blocos de código hoje.
for (const [name, language] of Object.entries({ tsx, typescript, javascript, python, bash, json, css })) SyntaxHighlighter.registerLanguage(name, language);

const YOUTUBE_URL = "https://www.youtube.com"

interface MarkdownText {
  text: string;
}

// Keep the page title as the only h1 and compress skipped source levels.
function normalizeHeadingLevels() {
  return (tree: Root) => {
    const levels: number[] = [];
    let headingIndex = 0;
    for (const node of tree.children) {
      if (node.type !== "heading") continue;
      // Cada subtítulo ganha, em sequência, uma cor de destaque do design system.
      node.data = { ...node.data, hProperties: { style: `color: ${penColors[headingIndex++ % penColors.length]}` } };
      const originalDepth = node.depth;
      while (levels.length && levels[levels.length - 1] >= originalDepth) levels.pop();
      node.depth = Math.min(6, levels.length + 2) as typeof node.depth;
      levels.push(originalDepth);
    }
  };
}

export default function MarkdownFormatter({ text }: MarkdownText) {
  return (
    <Markdown
      remarkPlugins={[remarkGfm, normalizeHeadingLevels, remarkToc, remarkCallout]}
      className={styles.prose}
      components={{
        code(props) {
          const { children, className, node, ...rest } = props;
          const match = /language-(\w+)/.exec(className || "");
          return match ? (
            <div className={styles.codeBlock}>
              <SyntaxHighlighter
                PreTag="div"
                language={match[1]}
                style={gruvboxDark}
              >
                {String(children).replace(/\n$/, "")}
              </SyntaxHighlighter>
            </div>
          ) : (
            <code {...rest} className={"bg-gray-600 px-1 font-mono"}>
              {children}
            </code>
          );
        },
        p(props) {
          // Embeds and images render block elements. A <p> around them is
          // repaired by the browser before React hydrates, changing the tree.
          const containsBlock = props.node?.children.some((child) =>
            child.type === "element" && (
              child.tagName === "img" ||
              (child.tagName === "a" && String(child.properties.href).startsWith(YOUTUBE_URL))
            )
          );
          if (containsBlock) {
            return <div>{props.children}</div>;
          }

          const childContent =
            typeof props.children === "string" ? props.children : "";

          if (childContent == "/") {
            return null
          }

          if (childContent.startsWith("$$") && childContent.endsWith("$$")) {
            const strippedContent = childContent.slice(2, -2);
            return (
              <Center>
                <p
                  className="text-base lg:text-lg font-light leading-loose italic my-14 formula-text border border-white-main p-10 rounded-xl text-white-main"
                  {...props}
                >
                  {strippedContent}
                </p>
              </Center>
            );
          }

          return (
            <p {...props}>
              {props.children}
            </p>
          );
        },
        a(props) {

          if (props.href?.startsWith(YOUTUBE_URL)) {
            return (
              <Center my={4}>
                <AspectRatio maxW="860px" w="100%" ratio={16 / 9}>
                  <iframe
                    title="youtube-video"
                    src={props.href.replace("watch?v=", "embed/")}
                    allowFullScreen
                  />
                </AspectRatio>
              </Center>
            );
          }

          const preview = getLinkPreview(props.href);
          if (props.href && preview) {
            return (
              <HoverPreviewLink href={props.href} preview={preview} target="_blank" rel="noopener noreferrer" style={{ whiteSpace: "normal" }}>
                {props.children}
              </HoverPreviewLink>
            );
          }

          return (
            <a
              href={props.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {props.children}
            </a>
          );
        },
        table(props) {
          return (
            <TableContainer>
              <Table variant={"simple"} my={10}>
                {props.children}
              </Table>
            </TableContainer>
          );
        },
        thead(props) {
          return <Thead>{props.children}</Thead>;
        },
        tbody(props) {
          return <Tbody>{props.children}</Tbody>;
        },
        tr(props) {
          return <Tr>{props.children}</Tr>;
        },
        th(props) {
          return <Th className="text-left">{props.children}</Th>;
        },
        td(props) {
          return <Td className="text-left">{props.children}</Td>;
        },
        img(props) {
          return (
            <div className="flex justify-center items-center my-6 flex-col text-center">
              <Image
                src={typeof props.src === "string" ? props.src : undefined}
                boxSize={["100%", "80%", "70%"]}
                alt={props.alt}
              />
              <Text className={styles.caption}>
                {props.alt}
              </Text>
            </div>
          );
        },
      }}
    >
      {text}
    </Markdown>
  );
}
