/** Shared Figma references for Folio Design System. */

export const FOLIO_FIGMA = {
  fileKey: '4B8z2kPPKpDzyjZ9tv5zfI',
  fileName: 'FOLIO-DS',
  /** Foundations / token page entry node from the shared Figma URL. */
  foundationsNodeId: '14:709',
  /** Components / Buttons · Light documentation frame. */
  buttonsNodeId: '14:63',
  /** Folio / Button component set. */
  buttonComponentNodeId: '46:602',
  get fileUrl() {
    return `https://www.figma.com/design/${this.fileKey}/${this.fileName}?node-id=14-709`;
  },
  nodeUrl(nodeId: string) {
    const queryId = nodeId.replace(':', '-');
    return `https://www.figma.com/design/${this.fileKey}/${this.fileName}?node-id=${queryId}`;
  },
} as const;
