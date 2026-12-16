import { ElementType, ReactNode, SyntheticEvent } from 'react';
import { $ } from '@dna-platform/chemistry';
import { $Annotation, $Append, $Cover, $TableOfContents, $Writing, Given, Theme as PublicTheme, html } from '@dna-platform/public';
import { DesignTheme } from './2.3-on-designs~theme.tsx';
import { $Book } from './2-on-books~code.tsx';
import { EditorMode as editorMode } from './2.4.3-on-editors~code.tsx';
import { $Chapter } from './1-on-chapters~code.tsx';
import { margins, withMargin, withNotesSwitch } from './1.7-on-margins~code.tsx';
import { $ContentTree, $PartNavigation, Whisper as whisper } from './2.4.2-on-content-trees~code.tsx';
import { $Listing, $PoppedOut } from './2.4.4-on-listings~code.tsx';
import { $Option, OfABookSpecification, Tab as tab } from './2.4.6-on-switches~code.tsx';

export class $Design extends $Book {
    get devices(): Given<$Annotation>[] { return [PhoneDevice, TabletDevice, DesktopDevice]; }
    get device(): number { return this.devices.findIndex(device => this.annotations.expressed(device) !== undefined); }

    override key(event: KeyboardEvent): void {
        if (event.defaultPrevented || event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
        if (this.typing(event)) return;
        switch (event.key) {
            case '1':
            case '2':
            case '3':
                this.show(this.devices[Number(event.key) - 1]);
                break;
            case 'f':
            case 'F':
                this.toggle(DesignAlone);
                break;
            case 'Escape':
                if (![this.$is].flat().includes(DesignAlone)) return super.key(event);
                this.$is = [this.$is].flat().filter(annotation => annotation !== DesignAlone);
                break;
            default:
                return super.key(event);
        }
        event.preventDefault();
    }

    show(device: Given<$Annotation>): void {
        const others = [this.$is].flat().filter(annotation => !this.devices.includes(annotation));
        this.$is = others;
        this.$is = [device, ...others];
    }

    toggle(option: Given<$Annotation>): void {
        const annotations = [this.$is].flat();
        this.$is = annotations.includes(option)
            ? annotations.filter(annotation => annotation !== option)
            : [option, ...annotations];
    }

    override popOut(name: string, device = String(this.device)): void {
        super.popOut(name, device);
    }

    protected override reopen(kept: string[]): void {
        super.reopen(kept);
        const device = this.devices[Number(kept[1])];
        if (device !== undefined) this.show(device);
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-design');
        const DesktopDevice = $(desktopDevice);
        const Whisper = $(whisper);
        const EditorMode = $(editorMode);
        this.annotations.add(this,
            <EditorMode />,
            <DesktopDevice />,
            <Whisper />
        );
    }

    protected override $Bound(): void {
        for (const chapter of this.text.find($Chapter))
            if (!chapter.is($Cover) && !chapter.is($TableOfContents)) margins(chapter, this);
        super.$Bound();
        const navigation = this.table?.annotations.expressed($ContentTree)?.text.find($PartNavigation)[0];
        if (navigation === undefined) return;
        withMargin(navigation, `${this.title?.name ?? ''} / Navigator`, this);
        withNotesSwitch(navigation, this);
    }
}

export class $Device extends $Annotation {
    specification = new OfABookSpecification();

    override defines(writing: $Writing): void {
        for (const annotation of writing.annotations.after(this))
            if (annotation instanceof $Device)
                writing.annotations.express(annotation, false);
    }

    override erase(writing: $Writing): void {
        writing.classes.revert(this);
    }
}

export class $PhoneDevice extends $Device {
    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-phone-device');
    }
}

export class $TabletDevice extends $Device {
    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-tablet-device');
    }
}

export class $DesktopDevice extends $Device {
    override defines(writing: $Writing): void {
        super.defines(writing);
        writing.classes.add(this, 'pa-desktop-device');
    }
}

export class $DesignAlone extends $Option {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-design-alone');
    }
}

export class $Viewer extends $Listing {
    protected designs = ['.html', '.png', '.jpg'];
    override get component(): ElementType { return Viewer; }
    override get files(): $Append[] { return super.files.filter(file => this.designs.includes(file.$type)); }
    protected sizes: Record<string, [number, number]> = { phone: [390, 844], tablet: [820, 1180], desktop: [1536, 864] };
    get address(): string { return this.openFile === undefined ? '' : html.copy(this.openFile.text).trim(); }
    get designBook(): $Design | undefined {
        const book = this.book;
        return book instanceof $Design ? book : undefined;
    }

    get alone(): boolean {
        const annotations = this.book?.annotations;
        return annotations?.expressed($PoppedOut) !== undefined || annotations?.expressed($DesignAlone) !== undefined;
    }

    override write(): ReactNode {
        const file = this.openFile;
        if (file === undefined || this.hidden) return null;
        if (this.alone) {
            return (
                <>
                    {this.options()}
                    <div className="pd-stage">
                        {this.device(file, '')}
                    </div>
                </>
            );
        }
        const names = ['phone', 'tablet', 'desktop'];
        return (
            <div className="pd-previews">
                {[2, 1, 0].map(index => (
                    <div
                        key={names[index]}
                        className={`pd-preview pd-${names[index]}`}
                    >
                        <span className="pd-caption">
                            {names[index]}
                            {this.square(this.place(names[index]), `the ${names[index]}`)}
                        </span>
                        <div className="pd-frame">
                            {this.device(file, names[index], () => this.choose(file, names[index]))}
                        </div>
                        {this.noting.includes(this.place(names[index])) ? this.writing(this.place(names[index]), `the ${names[index]}`) : null}
                    </div>
                ))}
            </div>
        );
    }

    device(file: $Append, device: string, press?: () => void): ReactNode {
        return (
            <div className="pd-device">
                <div className="pd-body">
                    <div className="pd-screen">
                        {this.draw(file, device)}
                        {press === undefined ? null : (
                            <button
                                type="button"
                                className="pd-open"
                                aria-label="open this design in a browser tab of its own"
                                onClick={press}
                            />
                        )}
                    </div>
                    <span className="pd-island" />
                    <span className="pd-lens" />
                </div>
                <div className="pd-base" />
            </div>
        );
    }

    choose(file: $Append, device: string): void {
        const [width, height] = this.sizes[device] ?? this.sizes.desktop;
        open(`${this.address}?device=${device}`, `${file.$identifier}-${device}`, `popup,width=${width},height=${height}`);
    }

    override options(): ReactNode {
        const Tab = $(tab);
        const devices = [phoneDevice, tabletDevice, desktopDevice];
        return (
            <span className="pd-options">
                <span className="pd-phone">
                    <Tab
                        annotation={phoneDevice}
                        family={devices}
                    >
                        phone
                    </Tab>
                </span>
                <span className="pd-tablet">
                    <Tab
                        annotation={tabletDevice}
                        family={devices}
                    >
                        tablet
                    </Tab>
                </span>
                <span className="pd-desktop">
                    <Tab
                        annotation={desktopDevice}
                        family={devices}
                    >
                        desktop
                    </Tab>
                </span>
            </span>
        );
    }

    draw(file: $Append, device: string): ReactNode {
        if (file.$type !== '.html') {
            return (
                <img
                    src={this.address}
                    alt=""
                />
            );
        }
        return (
            <iframe
                src={device === '' ? this.address : `${this.address}?device=${device}`}
                title={`${file.$identifier}${file.$type}`}
                onLoad={this.loaded}
            />
        );
    }

    loaded(event: SyntheticEvent<HTMLIFrameElement>): void {
        const book = this.designBook;
        event.currentTarget.contentWindow?.addEventListener('keydown', keyboardEvent => {
            if (!keyboardEvent.key.startsWith('Arrow')) book?.key(keyboardEvent);
        });
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-viewer', 'pd-illustration');
    }
}

export const Design = $($Design);
export const PhoneDevice = $($PhoneDevice);
export const TabletDevice = $($TabletDevice);
export const DesktopDevice = $($DesktopDevice);
export const DesignAlone = $($DesignAlone);
export const Viewer = $($Viewer);
$(Design, PublicTheme)(DesignTheme);

const phoneDevice = PhoneDevice;
const tabletDevice = TabletDevice;
const desktopDevice = DesktopDevice;
