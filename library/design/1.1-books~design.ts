declare class $Navigator extends $Paragraph {
    get tree(): $ContentCatalogue | undefined;
    get chapters(): $Chapter[];
    walk(step: number): void;
}

declare class $Illustration extends $Figure {
    get follows(): boolean;
    get switches(): Given<$Annotation>[];
}

declare class $Listing extends $Illustration {}

declare class $ObjectModel extends $Illustration {}

declare class $Picture extends $Illustration {
    get follows(): true;
    get nearest(): $Figure | undefined;
}

declare class $Reviewing extends $Option {}

declare class $Kept extends $Annotation {}

declare class $Writing extends $Chemical {
    get place(): string;
}

declare class $Margin extends $Format {
    get notes(): $Note[];
}

declare class $Subtitle extends $Note {}

declare class $Tagline extends $Note {}

declare class $Thought extends $Note {}

declare class $Summary extends $Note {}

declare class $ChapterTheme extends $Format {
    get theme(): $Theme;
}

declare class $LibraryTheme extends $Theme {}

declare class $IdentityTheme extends $Theme {}
