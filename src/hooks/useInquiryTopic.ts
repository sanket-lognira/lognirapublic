import { useSearchParams } from "react-router-dom";

export function useInquiryTopic(): string | null {
  const [params] = useSearchParams();
  const topic = params.get("topic")?.trim();
  return topic ? topic : null;
}
