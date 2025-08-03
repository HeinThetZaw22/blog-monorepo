"use client";

import React from "react";
import DOMPurify from "dompurify";

type Props = {
  html: string;
  className?: string;
};

const SanitizedContent: React.FC<Props> = ({ html, className }) => {
  const cleanHtml = React.useMemo(() => {
    return DOMPurify.sanitize(html);
  }, [html]);

  const isHtml = /<\/?[a-z][\s\S]*>/i.test(html);

  return isHtml ? (
    <div
      className={`prose prose-sm sm:prose lg:prose-lg max-w-full overflow-x-auto ${className ?? ""}`}
      dangerouslySetInnerHTML={{ __html: cleanHtml }}
    />
  ) : (
    <p className={className}>{html}</p>
  );
};

export default SanitizedContent;
