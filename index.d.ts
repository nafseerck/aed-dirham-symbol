export interface DirhamSymbolProps {
  className?: string;
  style?: React.CSSProperties;
  size?: 'sm' | 'md' | 'lg' | 'xl' | string;
  [key: string]: any;
}

export interface VueDirhamSymbolProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | string;
  className?: string;
}

/**
 * Get the Dirham symbol as an SVG string
 */
export declare function getDirhamSymbol(): string;

/**
 * Get the Dirham symbol as a base64 data URL
 */
export declare function getDirhamSymbolDataURL(): string;

/**
 * Get the path to the SVG file
 */
export declare function getDirhamSymbolPath(): string;

/**
 * Get the path to the CSS file
 */
export declare function getDirhamCSSPath(): string;

/**
 * React component for the Dirham symbol
 */
export declare function DirhamSymbol(props: DirhamSymbolProps): React.ReactElement | string;

/**
 * Vue component definition for the Dirham symbol
 */
export declare const DirhamSymbolVue: {
  name: string;
  props: {
    size: {
      type: StringConstructor;
      default: string;
      validator: (value: string) => boolean;
    };
    className: {
      type: StringConstructor;
      default: string;
    };
  };
  computed: {
    symbolStyle(): {
      display: string;
      width: string;
      height: string;
      verticalAlign: string;
    };
  };
  template: string;
  methods: {
    getDirhamSymbol: typeof getDirhamSymbol;
  };
};

/**
 * Angular directive definition
 */
export declare const DirhamSymbolAngular: {
  selector: string;
  template: string;
  inputs: string[];
};

declare const _default: {
  getDirhamSymbol: typeof getDirhamSymbol;
  getDirhamSymbolDataURL: typeof getDirhamSymbolDataURL;
  getDirhamSymbolPath: typeof getDirhamSymbolPath;
  getDirhamCSSPath: typeof getDirhamCSSPath;
  DirhamSymbol: typeof DirhamSymbol;
  DirhamSymbolVue: typeof DirhamSymbolVue;
  DirhamSymbolAngular: typeof DirhamSymbolAngular;
};

export default _default;