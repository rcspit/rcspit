export interface Member {
    name: string;
    image: string;
  }
  
  export interface TextMosaicAnimationProps {
    members: Member[];
    text?: string;
    tileSize?: number;
    gap?: number;
  }
  
  