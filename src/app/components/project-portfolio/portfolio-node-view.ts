import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { PortfolioNode } from '../../utils/html-preview';

@Component({
  selector: 'app-portfolio-node-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule],
  template: `
    @for (node of nodes(); track $index) {
      @switch (node.kind) {
        @case ('header') {
          <header
            class="transition-all"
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
            @if (node.children.length > 0) {
              <app-portfolio-node-view
                [nodes]="node.children"
                (linkClicked)="linkClicked.emit($event)"
              />
            }
          </header>
        }

        @case ('section') {
          <section
            class="transition-all"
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
            @if (node.children.length > 0) {
              <app-portfolio-node-view
                [nodes]="node.children"
                (linkClicked)="linkClicked.emit($event)"
              />
            }
          </section>
        }

        @case ('div') {
          <div
            class="transition-all"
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
            @if (node.children.length > 0) {
              <app-portfolio-node-view
                [nodes]="node.children"
                (linkClicked)="linkClicked.emit($event)"
              />
            }
          </div>
        }

        @case ('footer') {
          <footer
            class="transition-all"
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
            @if (node.children.length > 0) {
              <app-portfolio-node-view
                [nodes]="node.children"
                (linkClicked)="linkClicked.emit($event)"
              />
            }
          </footer>
        }

        @case ('ul') {
          <ul
            class="list-disc pl-5 space-y-1.5 my-2"
            [style.background-color]="node.style.backgroundColor || null"
            [style.color]="node.style.color || null"
            [style.font-family]="node.style.fontFamily || null"
            [style.font-size]="node.style.fontSize || null"
            [style.text-align]="node.style.textAlign || null"
            [style.padding]="node.style.padding || null"
            [style.margin]="node.style.margin || null"
          >
            @if (node.children.length > 0) {
              <app-portfolio-node-view
                [nodes]="node.children"
                (linkClicked)="linkClicked.emit($event)"
              />
            }
          </ul>
        }

        @case ('li') {
          <li
            class="text-sm leading-relaxed"
            [style.color]="node.style.color || null"
            [style.font-size]="node.style.fontSize || null"
          >
            {{ node.text }}
          </li>
        }

        @case ('h1') {
          <h1
            class="text-2xl sm:text-3xl font-extrabold font-heading leading-tight break-words mb-1"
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
            class="text-lg sm:text-xl font-extrabold font-heading leading-snug break-words mt-2 mb-1.5"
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
            class="text-base font-bold font-heading leading-snug break-words mt-2 mb-1"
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
            class="text-sm leading-relaxed break-words my-1"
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
          <button
            type="button"
            (click)="linkClicked.emit(node.href || '#')"
            [attr.title]="node.title || null"
            [style.color]="node.style.color || null"
            [style.font-size]="node.style.fontSize || null"
            class="inline-flex items-center gap-1 text-sm font-bold underline underline-offset-2 mt-1.5 cursor-pointer hover:opacity-80"
          >
            <span>{{ node.text || node.href }}</span>
            <mat-icon class="text-xs">open_in_new</mat-icon>
          </button>
        }

        @case ('img') {
          @if (node.image; as img) {
            <div
              class="inline-flex flex-col items-center justify-center overflow-hidden bg-slate-100 border border-slate-200 mb-2 shadow-xs"
              [style.width.px]="img.displayWidth"
              [style.height.px]="img.displayHeight"
              [style.border-radius]="node.style.borderRadius || '12px'"
            >
              @if (img.resolvedLocalSrc) {
                <img
                  [src]="img.resolvedLocalSrc"
                  [alt]="img.alt || img.src"
                  class="w-full h-full object-cover"
                  referrerpolicy="no-referrer"
                />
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
  readonly linkClicked = output<string>();
}
