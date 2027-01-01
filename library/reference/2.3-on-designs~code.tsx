import { ElementType, ReactNode, SyntheticEvent } from 'react';
import { $, $Chemical } from '@dna-platform/chemistry';
import { $Annotation, $Append, $Figure, $Writing, Given, Theme as PublicTheme, html } from '@dna-platform/public';
import { DesignTheme } from './2.3-on-designs~theme.tsx';
import { $SlideMark } from './1.10-on-presentations~code.tsx';
import { $Book } from './2-on-books~code.tsx';
import { EditorMode as editorMode } from './2.4.3-on-editors~code.tsx';
import { Whisper as whisper } from './2.4.2-on-content-catalogues~code.tsx';
import { appendixFile, fileName } from './2.4.1-on-appendices~code.tsx';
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

export class $PhoneMark extends $SlideMark {
    override mark = 'phone';
}

export class $TabletMark extends $SlideMark {
    override mark = 'tablet';
}

export class $DesktopMark extends $SlideMark {
    override mark = 'desktop';
}

export class $DesignAlone extends $Option {
    override defines(writing: $Writing): void {
        writing.classes.add(this, 'pa-design-alone');
    }
}

export const designAddress = (file: $Append): string => html.copy(file.text).trim();

export const openDesign = (file: $Append, device: string): void => {
    open(`${designAddress(file)}?device=${device}`, `${file.$identifier}-${device}`);
};

export const deviceFrame = (screen: ReactNode, press?: () => void): ReactNode => (
    <div className="pd-device">
        <div className="pd-body">
            <div className="pd-screen">
                {screen}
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

export class $Preview extends $Figure {
    override $type = '.html';
    $device = 'desktop';
    protected _file?: $Append;
    override get append(): $Append | undefined { return this._file ??= super.append ?? appendixFile(this.chapter, this.$identifier, this.$type); }
    get caption(): string { return html.copy(this.text).trim(); }

    $Preview(...chemicals: $Chemical[]) {
        this.$Writing(...chemicals);
        this.containers.replace(this, 'span', 'div');
    }

    override write(): ReactNode {
        const file = this.append;
        const device = this.$device;
        if (file === undefined) return null;
        const screen = (
            <iframe
                src={`${designAddress(file)}?device=${device}`}
                title={fileName(file)}
                loading="lazy"
                tabIndex={-1}
            />
        );
        return (
            <>
                <div className={`pd-preview pd-${device}`}>
                    <div className="pd-frame">
                        {deviceFrame(screen, () => openDesign(file, device))}
                    </div>
                </div>
                <span className="pd-caption">
                    {this.caption}
                </span>
            </>
        );
    }

    protected override $Define(): void {
        super.$Define();
        this.classes.add(this, 'pd-viewer', 'pd-preview-figure');
    }
}

export class $Viewer extends $Listing {
    protected designs = ['.html', '.png', '.jpg'];
    override get component(): ElementType { return Viewer; }
    override get files(): $Append[] { return super.files.filter(file => this.designs.includes(file.$type)).slice(0, 1); }
    override get figures(): $Figure[] { return super.figures.filter(figure => !(figure instanceof $Preview)); }
    get screens(): $Append[] { return super.files.filter(file => this.designs.includes(file.$type)).slice(1); }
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
                            {this.device(file, names[index], () => openDesign(file, names[index]))}
                        </div>
                        {this.noting.includes(this.place(names[index])) ? this.writing(this.place(names[index]), `the ${names[index]}`) : null}
                    </div>
                ))}
                {this.screens.length === 0 ? null : (
                    <div className="pd-screens">
                        {this.screens.map(screen => this.screen(screen))}
                    </div>
                )}
            </div>
        );
    }

    screen(file: $Append): ReactNode {
        const name = file.$identifier;
        const place = this.place(name);
        return (
            <div
                key={name}
                className="pd-preview pd-screen-preview"
            >
                <span className="pd-caption">
                    {name}
                    {this.square(place, `the ${name}`)}
                </span>
                <div className="pd-frame">
                    {this.device(file, 'screen', () => openDesign(file, 'desktop'))}
                </div>
                {this.noting.includes(place) ? this.writing(place, `the ${name}`) : null}
            </div>
        );
    }

    device(file: $Append, device: string, press?: () => void): ReactNode {
        return deviceFrame(this.draw(file, device), press);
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
                    src={designAddress(file)}
                    alt=""
                />
            );
        }
        return (
            <iframe
                src={device === '' ? designAddress(file) : `${designAddress(file)}?device=${device}`}
                title={fileName(file)}
                loading="lazy"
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
export const PhoneMark = $($PhoneMark);
export const TabletMark = $($TabletMark);
export const DesktopMark = $($DesktopMark);
export const DesignAlone = $($DesignAlone);
export const Preview = $($Preview);
export const Viewer = $($Viewer);
$(Design, PublicTheme)(DesignTheme);

const phoneDevice = PhoneDevice;
const tabletDevice = TabletDevice;
const desktopDevice = DesktopDevice;
