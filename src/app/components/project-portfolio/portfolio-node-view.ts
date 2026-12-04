import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { PortfolioNode } from '../../utils/html-preview';

@Component({
  selector: 'app-portfolio-node-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule],
  template: `
    @for (node of nodes(); track $index) {
      @let isHighlighted = highlightTag() === node.kind;
      @switch (node.kind) {
        @case ('header') {
          <header
            class="transition-all relative"
            [class.ring-2]="isHighlighted"
            [class.ring-amber-400]="isHighlighted"
            [class.ring-offset-2]="isHighlighted"
            [style.background-color]="node.style.backgroundColor || null"
            [style.color]="node.style.color || null"
            [style.font-family]="node.style.fontFamily || null"
            [style.font-size]="node.style.fontSize || null"
            [style.text-align]="node.style.textAlign || null"
            [style.padding]="node.style.padding || null"
            [style.margin]="node.style.margin || null"
            [style.border-radius]="node.style.borderRadius || null"
            [style.border]="node.style.border || null"
          >
            @if (isHighlighted) {
              <span class="inline-block px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-mono text-[10px] font-extrabold mb-1">
                &lt;header&gt;
              </span>
            }
            @if (node.children.length > 0) {
              <app-portfolio-node-view
                [nodes]="node.children"
                [highlightTag]="highlightTag()"
                (linkClicked)="linkClicked.emit($event)"
              />
            }
          </header>
        }

        @case ('section') {
          <section
            class="transition-all relative"
            [class.ring-2]="isHighlighted"
            [class.ring-amber-400]="isHighlighted"
            [class.ring-offset-2]="isHighlighted"
            [style.background-color]="node.style.backgroundColor || null"
            [style.color]="node.style.color || null"
            [style.font-family]="node.style.fontFamily || null"
            [style.font-size]="node.style.fontSize || null"
            [style.text-align]="node.style.textAlign || null"
            [style.padding]="node.style.padding || null"
            [style.margin]="node.style.margin || null"
            [style.border-radius]="node.style.borderRadius || null"
            [style.border]="node.style.border || null"
          >
            @if (isHighlighted) {
              <span class="inline-block px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-mono text-[10px] font-extrabold mb-1">
                &lt;section&gt;
              </span>
            }
            @if (node.children.length > 0) {
              <app-portfolio-node-view
                [nodes]="node.children"
                [highlightTag]="highlightTag()"
                (linkClicked)="linkClicked.emit($event)"
              />
            }
          </section>
        }

        @case ('div') {
          <div
            class="transition-all relative"
            [class.ring-2]="isHighlighted"
            [class.ring-amber-400]="isHighlighted"
            [class.ring-offset-2]="isHighlighted"
            [style.background-color]="node.style.backgroundColor || null"
            [style.color]="node.style.color || null"
            [style.font-family]="node.style.fontFamily || null"
            [style.font-size]="node.style.fontSize || null"
            [style.text-align]="node.style.textAlign || null"
            [style.padding]="node.style.padding || null"
            [style.margin]="node.style.margin || null"
            [style.border-radius]="node.style.borderRadius || null"
            [style.border]="node.style.border || null"
          >
            @if (isHighlighted) {
              <span class="inline-block px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-mono text-[10px] font-extrabold mb-1">
                &lt;div&gt;
              </span>
            }
            @if (node.children.length > 0) {
              <app-portfolio-node-view
                [nodes]="node.children"
                [highlightTag]="highlightTag()"
                (linkClicked)="linkClicked.emit($event)"
              />
            }
          </div>
        }

        @case ('footer') {
          <footer
            class="transition-all relative"
            [class.ring-2]="isHighlighted"
            [class.ring-amber-400]="isHighlighted"
            [class.ring-offset-2]="isHighlighted"
            [style.background-color]="node.style.backgroundColor || null"
            [style.color]="node.style.color || null"
            [style.font-family]="node.style.fontFamily || null"
            [style.font-size]="node.style.fontSize || null"
            [style.text-align]="node.style.textAlign || null"
            [style.padding]="node.style.padding || null"
            [style.margin]="node.style.margin || null"
            [style.border-radius]="node.style.borderRadius || null"
            [style.border]="node.style.border || null"
          >
            @if (isHighlighted) {
              <span class="inline-block px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-mono text-[10px] font-extrabold mb-1">
                &lt;footer&gt;
              </span>
            }
            @if (node.children.length > 0) {
              <app-portfolio-node-view
                [nodes]="node.children"
                [highlightTag]="highlightTag()"
                (linkClicked)="linkClicked.emit($event)"
              />
            }
          </footer>
        }

        @case ('ul') {
          <ul
            class="list-disc pl-5 space-y-1.5 my-2 rounded-lg transition-all"
            [class.ring-2]="isHighlighted"
            [class.ring-amber-400]="isHighlighted"
            [class.bg-amber-50/40]="isHighlighted"
            [style.background-color]="node.style.backgroundColor || null"
            [style.color]="node.style.color || null"
            [style.font-family]="node.style.fontFamily || null"
            [style.font-size]="node.style.fontSize || null"
            [style.text-align]="node.style.textAlign || null"
            [style.padding]="node.style.padding || null"
            [style.margin]="node.style.margin || null"
          >
            @if (isHighlighted) {
              <div class="text-[10px] font-mono font-extrabold text-amber-900 bg-amber-300 inline-block px-1.5 py-0.5 rounded -ml-4 mb-1">
                &lt;ul&gt; list wrapper
              </div>
            }
            @if (node.children.length > 0) {
              <app-portfolio-node-view
                [nodes]="node.children"
                [highlightTag]="highlightTag()"
                (linkClicked)="linkClicked.emit($event)"
              />
            }
          </ul>
        }

        @case ('li') {
          <li
            class="text-sm leading-relaxed rounded px-1 transition-all"
            [class.bg-amber-200/70]="isHighlighted"
            [class.text-slate-950]="isHighlighted"
            [style.color]="node.style.color || null"
            [style.font-size]="node.style.fontSize || null"
          >
            {{ node.text }}
            @if (isHighlighted) {
              <span class="ml-1.5 text-[10px] font-mono font-bold text-amber-900">&lt;li&gt;</span>
            }
          </li>
        }

        @case ('h1') {
          <h1
            class="text-2xl sm:text-3xl font-extrabold font-heading leading-tight break-words mb-1 rounded px-1 transition-all"
            [class.ring-2]="isHighlighted"
            [class.ring-amber-400]="isHighlighted"
            [attr.title]="node.title || null"
            [style.background-color]="node.style.backgroundColor || null"
            [style.color]="node.style.color || null"
            [style.font-family]="node.style.fontFamily || null"
            [style.font-size]="node.style.fontSize || null"
            [style.text-align]="node.style.textAlign || null"
          >
            {{ node.text }}
          </h1>
        }

        @case ('h2') {
          <h2
            class="text-lg sm:text-xl font-extrabold font-heading leading-snug break-words mt-2 mb-1.5 rounded px-1 transition-all"
            [class.ring-2]="isHighlighted"
            [class.ring-amber-400]="isHighlighted"
            [attr.title]="node.title || null"
            [style.background-color]="node.style.backgroundColor || null"
            [style.color]="node.style.color || null"
            [style.font-family]="node.style.fontFamily || null"
            [style.font-size]="node.style.fontSize || null"
            [style.text-align]="node.style.textAlign || null"
          >
            {{ node.text }}
          </h2>
        }

        @case ('h3') {
          <h3
            class="text-base font-bold font-heading leading-snug break-words mt-2 mb-1 rounded px-1 transition-all"
            [class.ring-2]="isHighlighted"
            [class.ring-amber-400]="isHighlighted"
            [attr.title]="node.title || null"
            [style.background-color]="node.style.backgroundColor || null"
            [style.color]="node.style.color || null"
            [style.font-family]="node.style.fontFamily || null"
            [style.font-size]="node.style.fontSize || null"
            [style.text-align]="node.style.textAlign || null"
          >
            {{ node.text }}
          </h3>
        }

        @case ('p') {
          <p
            class="text-sm leading-relaxed break-words my-1 rounded px-1 transition-all"
            [class.ring-2]="isHighlighted"
            [class.ring-amber-400]="isHighlighted"
            [attr.title]="node.title || null"
            [style.background-color]="node.style.backgroundColor || null"
            [style.color]="node.style.color || null"
            [style.font-family]="node.style.fontFamily || null"
            [style.font-size]="node.style.fontSize || null"
            [style.text-align]="node.style.textAlign || null"
          >
            {{ node.text }}
          </p>
        }

        @case ('a') {
          @if (node.href) {
            <button
              type="button"
              (click)="linkClicked.emit(node.href)"
              [attr.title]="node.title || null"
              [class.ring-2]="isHighlighted"
              [class.ring-amber-400]="isHighlighted"
              [style.color]="node.style.color || null"
              [style.font-size]="node.style.fontSize || null"
              class="inline-flex items-center gap-1 text-sm font-bold underline underline-offset-2 mt-1.5 rounded px-1 cursor-pointer hover:opacity-80"
            >
              <span>{{ node.text || node.href }}</span>
              <mat-icon class="text-xs">open_in_new</mat-icon>
            </button>
          } @else {
            <span class="inline-flex items-center gap-1 text-sm text-slate-500 mt-1.5">
              <span>{{ node.text || 'Link text' }}</span>
              <span class="text-[10px] font-mono text-rose-600">(no href — not clickable)</span>
            </span>
          }
        }

        @case ('img') {
          @if (node.image; as img) {
            <div
              class="inline-flex flex-col items-center justify-center overflow-hidden border mb-2 shadow-xs transition-all p-1.5 text-center"
              [class.ring-2]="isHighlighted"
              [class.ring-amber-400]="isHighlighted"
              [class.bg-rose-50]="img.isBrokenDemo"
              [class.border-rose-300]="img.isBrokenDemo"
              [class.bg-slate-100]="!img.isBrokenDemo"
              [class.border-slate-200]="!img.isBrokenDemo"
              [style.width.px]="img.displayWidth"
              [style.height.px]="img.displayHeight"
              [style.border-radius]="node.style.borderRadius || '12px'"
            >
              @if (img.resolvedLocalSrc) {
                <img
                  [src]="img.resolvedLocalSrc"
                  [alt]="img.alt || img.src"
                  class="w-full h-full object-cover rounded-lg"
                  referrerpolicy="no-referrer"
                />
              } @else if (img.isBrokenDemo) {
                <mat-icon class="text-2xl text-rose-500">broken_image</mat-icon>
                <span class="text-[10px] font-mono font-bold text-rose-800 truncate max-w-full">
                  {{ img.src }} (broken)
                </span>
                @if (img.alt) {
                  <span class="text-[11px] font-semibold text-slate-900 bg-white px-1.5 py-0.5 rounded mt-1 leading-tight">
                    alt: "{{ img.alt }}"
                  </span>
                }
              } @else {
                <mat-icon class="text-2xl text-indigo-500">image</mat-icon>
                <span class="text-[10px] font-mono text-slate-700 px-1 truncate max-w-full">
                  {{ img.src || 'image' }}
                </span>
              }
            </div>
          }
        }
      }
    }
  `
})
export class PortfolioNodeViewComponent {
  readonly nodes = input.required<PortfolioNode[]>();
  readonly highlightTag = input<string | null>(null);
  readonly linkClicked = output<string>();
}
