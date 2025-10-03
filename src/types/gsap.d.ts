declare namespace gsap {
  interface AnimationVars {
    scrollTrigger?: gsap.DOMTarget | ScrollTrigger.Vars;
  }

  namespace core {
    interface Animation {}
  }

  type DOMTarget = string | Element | null;
  type Callback = (...args: any[]) => void;
}

declare class ScrollTrigger {
  static readonly version: string;
  static readonly isTouch: number;
  static isRegistered: boolean;

  readonly animation?: gsap.core.Animation | undefined;
  readonly callbackAnimation?: gsap.core.Animation | undefined;
  readonly direction: number;
  readonly end: number;
  readonly isActive: boolean;
  readonly pin?: Element;
  readonly progress: number;
  readonly scroller: Element | Window;
  readonly start: number;
  readonly trigger?: Element;
  readonly vars: ScrollTrigger.Vars;

  /**
   * Creates an instance of ScrollTrigger.
   * @param {ScrollTrigger.StaticVars} vars
   * @param {gsap.core.Animation} [animation]
   * @memberof ScrollTrigger
   */
  constructor(vars: ScrollTrigger.StaticVars, animation?: gsap.core.Animation);

  /**
   * Attach a new event listener to a ScrollTrigger event.
   *
   * ```js
   * ScrollTrigger.addEventListener("scrollStart", myFunc);
   * ```
   *
   * @static
   * @param {"scrollStart" | "scrollEnd" | "refreshInit" | "refresh" | "revert"} event
   * @param {gsap.Callback} callback
   * @memberof ScrollTrigger
   * @link `https://greensock.com/docs/v3/Plugins/ScrollTrigger/static.addEventListener()`
   */
  static addEventListener(event: "scrollStart" | "scrollEnd" | "refreshInit" | "refresh" | "matchMedia" | "revert", callback: gsap.Callback): void;

  /**
   * Creates a coordinated group of ScrollTriggers (one for each target element) that batch their callbacks within a certain interval
   *
   * ```js
   * ScrollTrigger.batch(".class", {
   *   interval: 0.1,
   *   batchMax: 3,
   *   onEnter: (elements, triggers) => gsap.to(elements, {opacity: 1, stagger: 0.15, overwrite: true}),
   *   onLeave: (elements, triggers) => gsap.set(elements, {opacity: 0, overwrite: true}),
   *   onEnterBack: (elements, triggers) => gsap.to(elements, {opacity: 1, stagger: 0.15, overwrite: true}),
   *   onLeaveBack: (elements, triggers) => gsap.set(elements, {opacity: 0, overwrite: true})
   * });
   * ```
   *
   * @static
   * @param {gsap.DOMTarget} targets
   * @param {ScrollTrigger.BatchVars} vars
   * @returns {ScrollTrigger[]} An Array of the resulting ScrollTrigger instances
   * @memberof ScrollTrigger
   * @link `https://greensock.com/docs/v3/Plugins/ScrollTrigger/static.batch()`
   */
  static batch(targets: gsap.DOMTarget, vars: ScrollTrigger.BatchVars): ScrollTrigger[];

  /**
   * Un-registers .matchMedia() break points (or just one).
   *
   * ```js
   * ScrollTrigger.clearMatchMedia();
   * ```
   *
   * @static
   * @param {string} [name]
   * @memberof ScrollTrigger
   * @link `https://greensock.com/docs/v3/Plugins/ScrollTrigger/static.clearMatchMedia()`
   */
  static clearMatchMedia(name?: string): void;

  /**
   * Clears any recorded scroll position data.
   *
   * ```js
   * ScrollTrigger.clearScrollMemory();
   * ```
   *
   * @static
   * @param {string} [scrollRestoration]
   * @memberof ScrollTrigger
   * @link `https://greensock.com/docs/v3/Plugins/ScrollTrigger/static.clearScrollMemory()`
   */
  static clearScrollMemory(scrollRestoration?: string): void;

  /**
   * Configure ScrollTrigger
   *
   * ```js
   * ScrollTrigger.config({
   *   limitCallbacks: true,
   *   autoRefreshEvents: "resize,load,visibilitychange,DOMContentLoaded"
   * });
   * ```
   *
   * @static
   * @param {ScrollTrigger.ConfigVars} vars
   * @memberof ScrollTrigger
   * @link `https://greensock.com/docs/v3/Plugins/ScrollTrigger/static.config()`
   */
  static config(vars: ScrollTrigger.ConfigVars): void;

  /**
   * Create scroll triggers that aren't directly connected to a tween or timeline.
   *
   * ```js
   * ScrollTrigger.create({
   *   trigger: "#id",
   *   start: "top top",
   *   end: "bottom 50%+=100px"
   * });
   * ```
   *
   * @static
   * @param {ScrollTrigger.StaticVars} vars
   * @returns {ScrollTrigger} The ScrollTrigger
   * @memberof ScrollTrigger
   * @link `https://greensock.com/docs/v3/Plugins/ScrollTrigger/static.create()`
   */
  static create(vars: ScrollTrigger.StaticVars): ScrollTrigger;

  /**
   * Set the default values that apply to every ScrollTrigger upon creation.
   *
   * ```js
   * ScrollTrigger.defaults({
   *   toggleActions: "restart pause resume none",
   *   markers: {startColor: "white", endColor: "white", fontSize: "18px", indent: 10}
   * });
   * ```
   *
   * @static
   * @param {ScrollTrigger.StaticVars} vars
   * @returns {ScrollTrigger.StaticVars} The config object
   * @memberof ScrollTrigger
   * @link `https://greensock.com/docs/v3/Plugins/ScrollTrigger/static.defaults()`
   */
  static defaults(vars: ScrollTrigger.StaticVars): ScrollTrigger.StaticVars;

  /**
   * Returns all ScrollTriggers that exist.
   *
   * ```js
   * ScrollTrigger.getAll("myID");
   * ```
   *
   * @static
   * @returns {ScrollTrigger[]} The ScrollTrigger
   * @memberof ScrollTrigger
   * @link `https://greensock.com/docs/v3/Plugins/ScrollTrigger/static.getAll()`
   */
  static getAll(): ScrollTrigger[];

  /**
   * Disables ALL ScrollTrigger functionality.
   *
   * ```js
   * ScrollTrigger.disable();
   * ```
   * @static
   * @param {boolean} reset
   * @param {boolean} kill
   * @memberof ScrollTrigger
   * @link `https://greensock.com/docs/v3/Plugins/ScrollTrigger/static.disable()`
   */
  static disable(reset?: boolean, kill?: boolean): void;

  /**
   * Enables all ScrollTrigger functionality again after ScrollTrigger.disable() was called.
   *
   * ```js
   * ScrollTrigger.enable();
   * ```
   * @static
   * @memberof ScrollTrigger
   * @link `https://greensock.com/docs/v3/Plugins/ScrollTrigger/static.enable()`
   */
  static enable(): void;

  /**
   * Returns the ScrollTrigger that was assigned the corresponding id.
   *
   * ```js
   * ScrollTrigger.getById("myID");
   * ```
   *
   * @static
   * @param {string} id
   * @returns {ScrollTrigger} The ScrollTrigger
   * @memberof ScrollTrigger
   * @link `https://greensock.com/docs/v3/Plugins/ScrollTrigger/static.getById()`
   */
  static getById(id: string): ScrollTrigger | undefined;

  /**
   * Returns a function to control the scroll position of a particular element
   *
   * ```js
   * let setScroll = ScrollTrigger.getScrollFunc(window);
   * setScroll(250);
   * ```
   *
   * @static
   * @param {(gsap.DOMTarget | Window)} element
   * @param {boolean} [horizontal]
   * @returns {ScrollTrigger.ScrollFunc}
   * @memberof ScrollTrigger
   */
  static getScrollFunc(element: gsap.DOMTarget | Window, horizontal?: boolean): ScrollTrigger.ScrollFunc;

  /**
   * Kills all ScrollTriggers
   *
   * ```js
   * ScrollTrigger.killAll();
   * ```
   *
   * @static
   * @param {boolean} [revert]
   * @param {boolean} [matchMedia]
   * @memberof ScrollTrigger
   * @link `https://greensock.com/docs/v3/Plugins/ScrollTrigger/static.killAll()`
   */
  static killAll(revert?: boolean, matchMedia?: boolean): void;

  /**
   * Kills and clears all ScrollTrigger instances
   *
   * @static
   * @memberof ScrollTrigger
   */
  static kill(): void;

  /**
   * Refreshes all ScrollTriggers
   *
   * ```js
   * ScrollTrigger.refresh();
   * ```
   *
   * @static
   * @param {boolean} [safe]
   * @memberof ScrollTrigger
   * @link `https://greensock.com/docs/v3/Plugins/ScrollTrigger/static.refresh()`
   */
  static refresh(safe?: boolean): void;
}

declare namespace ScrollTrigger {
  interface Vars {
    trigger?: gsap.DOMTarget;
    start?: string | number | Element | ((self: ScrollTrigger) => string | number);
    end?: string | number | Element | ((self: ScrollTrigger) => string | number);
    scroller?: gsap.DOMTarget | Window;
    scrub?: boolean | number;
    toggleActions?: string;
    anticipatePin?: number;
    pin?: boolean | gsap.DOMTarget;
    pinSpacing?: boolean | string;
    markers?: boolean | MarkerVars;
    id?: string;
    once?: boolean;
    snap?: number | number[] | { snapTo: number | number[] | "labels" | ((value: number) => number); directional?: boolean; duration?: number; delay?: number; ease?: string | Function; };
    onEnter?: (self: ScrollTrigger) => void;
    onLeave?: (self: ScrollTrigger) => void;
    onEnterBack?: (self: ScrollTrigger) => void;
    onLeaveBack?: (self: ScrollTrigger) => void;
    onUpdate?: (self: ScrollTrigger) => void;
    onToggle?: (self: ScrollTrigger) => void;
    onRefresh?: (self: ScrollTrigger) => void;
    onRefreshInit?: (self: ScrollTrigger) => void;
    fastScrollEnd?: boolean | number;
    preventOverlaps?: boolean | string;
    horizontal?: boolean;
    containerAnimation?: gsap.core.Animation;
    invalidateOnRefresh?: boolean;
  }

  interface StaticVars extends Vars {
    animation?: gsap.core.Animation;
  }

  interface MarkerVars {
    startColor?: string;
    endColor?: string;
    fontSize?: string;
    fontWeight?: string;
    indent?: number;
  }

  interface BatchVars extends Vars {
    interval?: number;
    batchMax?: number | ((self: ScrollTrigger, maxIndex: number) => boolean);
    onEnter?: (elements: Element[], triggers: ScrollTrigger[]) => void;
    onLeave?: (elements: Element[], triggers: ScrollTrigger[]) => void;
    onEnterBack?: (elements: Element[], triggers: ScrollTrigger[]) => void;
    onLeaveBack?: (elements: Element[], triggers: ScrollTrigger[]) => void;
  }

  interface ConfigVars {
    limitCallbacks?: boolean;
    syncInterval?: number;
    autoRefreshEvents?: string;
  }

  type ScrollFunc = (position: number) => void;
}