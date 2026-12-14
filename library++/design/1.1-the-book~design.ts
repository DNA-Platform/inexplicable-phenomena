declare class $Navigator extends $Paragraph {
    get tree(): $ContentTree | undefined;
    get chapters(): $Chapter[];
    walk(step: number): void;
}

declare class $Illustration extends $Figure {
    get follows(): boolean;
    get switches(): Given<$Annotation>[];
}

declare class $Listing extends $Illustration {}

declare class $Design extends $Illustration {
    get designBook(): $DesignBook | undefined;
    browse(): void;
}

declare class $Sketch extends $Design {
    get device(): $Device | undefined;
    walk(step: number): void;
}

declare class $ObjectModel extends $Design {}

declare class $Picture extends $Illustration {
    get follows(): true;
    get nearest(): $Figure | undefined;
}

declare class $Formal extends $Illustration {
    get markdown(): string;
}

declare class $Frontispiece extends $Illustration {
    get front(): $Chapter | undefined;
}

declare class $Folder extends $Format {}

declare class $File extends $Word {}

declare class $Square extends $File {}

declare class $Alone extends $Option {}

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

declare class $ChapterTheme extends $Format {
    get theme(): $Theme;
}

declare class $DesignBook extends $ReferenceManual {}

declare class $LibraryTheme extends $Theme {}

declare class $IdentityTheme extends $Theme {}
