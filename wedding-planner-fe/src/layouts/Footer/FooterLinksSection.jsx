import React from "react";
import Lists from "@src/components/Global/Lists/Lists";

function FooterLinksSection({ heading, links = [] }) {
  return <Lists heading={heading} links={links} />;
}

export default FooterLinksSection;
