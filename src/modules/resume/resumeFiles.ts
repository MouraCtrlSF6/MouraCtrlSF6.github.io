import portugueseUrl from "../../../docs/Lucas Moura da Silva - Engenheiro de Software.pdf?url";
import englishUrl from "../../../docs/Lucas Moura da Silva - Software Engineer.pdf?url";

export interface ResumeFile {
  url: string;
  name: string;
}

export const resumeFiles = {
  en: { url: englishUrl, name: "Lucas Moura da Silva - Software Engineer.pdf" },
  pt: {
    url: portugueseUrl,
    name: "Lucas Moura da Silva - Engenheiro de Software.pdf"
  }
} satisfies Record<"en" | "pt", ResumeFile>;
