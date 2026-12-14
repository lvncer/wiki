# cursorからnvimへの移行

結論から言うと、`vim.opt.mouse = "a"` を1行足せばマウス使えるよ！ちょっと最新の仕様を確認してから、init.lua の使い方も説明するね。

結論：`vim.opt.mouse = "a"` を1行足せばOK！
でも最近の Neovim なら、実はデフォルトで有効なんだよね。`mouse` のデフォルトは "nvi"、`mousemodel` は "popup_setpos" だから、クリックでカーソル移動、ドラッグで選択、右クリックでメニューが出るはず。`:` を押してコマンドラインモードに入ると、マウスは一時的に無効になるから、そこだけ覚えておいてね。

まず `nvim --version` でバージョンを見てほしい。0.11 以上なら下の設定がそのまま使えるよ。

## init.lua の使い方

```
~/.config/nvim/init.lua に置く（Windowsは ~/AppData/Local/nvim/init.lua）
        ↓
nvim を起動（初回は lazy.nvim が自動で git clone してプラグインを入れる）
        ↓
:Lazy で状態確認 / :checkhealth で診断
        ↓
LSPサーバ本体を別途インストール（これ忘れがち！）
        ↓
.ts / .py を開く → 補完・ジャンプが効く
```

LSP の設定だけ書いても、サーバ本体が入ってないと何も起きないよ。「使い方わからん」の原因はたぶんこれ。

```bash
npm i -g typescript typescript-language-server pyright
```

## 今の init.lua の操作

| キー                | 動作                           |
| ------------------- | ------------------------------ |
| `Space` `w` / `q`   | 保存 / 終了                    |
| `Space` `e`         | ファイルツリー開閉 (nvim-tree) |
| `Space` `f`         | ファイル検索 (Telescope)       |
| `Tab` / `Shift-Tab` | 補完候補の選択                 |
| `Enter`             | 補完の確定                     |

nvim-tree は、ツリーのファイルをダブルクリックでも開けるはず。

## 直したほうがいいところ

| #   | 問題                                                                                                             | 対処                                                                               |
| --- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 1   | mouse 未指定                                                                                                     | 明示しておく。ついでにクリップボード連携も                                         |
| 2   | `require('lspconfig')` は非推奨で、Nvim 0.11+ の `vim.lsp.config` に移行する流れ                                 | `vim.lsp.config` と `vim.lsp.enable` に置き換える                                  |
| 3   | nvim-treesitter はデフォルトブランチが `main` になり、完全に非互換の書き直し。今の書き方だとハイライトは効かない | `install()` を呼び、FileType で起動する。遅延読み込みは非対応なので `lazy = false` |
| 4   | nvim-tree の `setup` がない                                                                                      | 呼ぶ。netrw は無効化しておく                                                       |
| 5   | cmp に snippet 設定がない                                                                                        | `vim.snippet.expand` を設定する                                                    |

treesitter の `main` ブランチは、tree-sitter CLI と C コンパイラが必要だったはず。README で要件を確認してね。

## 修正版

```lua
-- lazy.nvim
local lazypath = vim.fn.stdpath("data") .. "/lazy/lazy.nvim"
if not vim.uv.fs_stat(lazypath) then
  vim.fn.system({
    "git", "clone", "--filter=blob:none", "--branch=stable",
    "https://github.com/folke/lazy.nvim.git",
    lazypath,
  })
end
vim.opt.rtp:prepend(lazypath)

-- Options
vim.g.mapleader = " "
vim.g.loaded_netrw = 1         -- nvim-tree と競合するので無効化
vim.g.loaded_netrwPlugin = 1

vim.opt.mouse = "a"            -- ★マウス
vim.opt.clipboard = "unnamedplus" -- ★yank/pasteがOSと共有される

vim.opt.number = true
vim.opt.relativenumber = true
vim.opt.tabstop = 2
vim.opt.shiftwidth = 2
vim.opt.expandtab = true
vim.opt.smartindent = true
vim.opt.termguicolors = true
vim.opt.cursorline = true
vim.opt.ignorecase = true
vim.opt.smartcase = true
vim.opt.incsearch = true
vim.opt.updatetime = 300

-- Plugins
require("lazy").setup({
  { "nvim-tree/nvim-tree.lua",
    config = function() require("nvim-tree").setup({}) end },
  { "nvim-telescope/telescope.nvim",
    dependencies = { "nvim-lua/plenary.nvim" } },
  { "neovim/nvim-lspconfig" },
  { "hrsh7th/nvim-cmp" },
  { "hrsh7th/cmp-nvim-lsp" },
  { "nvim-treesitter/nvim-treesitter",
    branch = "main", lazy = false, build = ":TSUpdate" },
})

-- LSP (Nvim 0.11+)
vim.lsp.config("*", {
  capabilities = require("cmp_nvim_lsp").default_capabilities(),
})
vim.lsp.enable({ "ts_ls", "pyright" })

-- Treesitter (main branch)
require("nvim-treesitter").install({
  "lua", "javascript", "typescript", "tsx", "python", "json",
})
vim.api.nvim_create_autocmd("FileType", {
  callback = function(args) pcall(vim.treesitter.start, args.buf) end,
})

-- Completion
local cmp = require("cmp")
cmp.setup({
  snippet = {
    expand = function(args) vim.snippet.expand(args.body) end,
  },
  mapping = {
    ["<Tab>"] = cmp.mapping.select_next_item(),
    ["<S-Tab>"] = cmp.mapping.select_prev_item(),
    ["<CR>"] = cmp.mapping.confirm({ select = false }), -- 未選択でEnterしても勝手に確定しない
  },
  sources = { { name = "nvim_lsp" } },
})

-- Keymaps
vim.keymap.set("n", "<leader>w", "<cmd>w<CR>")
vim.keymap.set("n", "<leader>q", "<cmd>q<CR>")
vim.keymap.set("n", "<leader>e", "<cmd>NvimTreeToggle<CR>")
vim.keymap.set("n", "<leader>f", "<cmd>Telescope find_files<CR>")
vim.keymap.set("n", "<C-p>", "<cmd>Telescope find_files<CR>") -- Cursorっぽく
vim.keymap.set("n", "<leader>g", "<cmd>Telescope live_grep<CR>") -- 要ripgrep
```

LSP が動いているかは `:checkhealth vim.lsp` で確認できるよ。

## LSP でよく使うキー (0.11 のデフォルト)

| キー     | 動作             |
| -------- | ---------------- |
| `K`      | ホバー表示       |
| `Ctrl-]` | 定義へジャンプ   |
| `grr`    | 参照一覧         |
| `grn`    | リネーム         |
| `gra`    | コードアクション |

## 歴史豆知識

```
1976  Bill Joy が vi を書く … 端末前提でマウスの出番なし
2014  Neovim が Vim からフォーク
2017  Neovim でマウスがデフォルトOFFに
2024  0.10 で mouse=nvi が復活（右クリックメニュー付き）
2025  0.11 で LSP 設定が本体に取り込まれ、lspconfig は「設定集」に
```

マウスのデフォルト有効化は 0.10 の頃に「again」として入ったから、Neovim は一度マウスを手放して戻ってきたことになるね。LSP 設定も、プラグインが担っていた「枠組み」部分が本体に上がった流れだよ。

マウスは補助輪だから、慣れてきたら外してね。`relativenumber` を付けてあるから、`5j` みたいに行数で飛ぶ練習をするとマウスが要らなくなるよ。

Sources:

- [Neovim: vim_diff (default-mouse)](https://neovim.io/doc/user/vim_diff/)
- [nvim-lspconfig README](https://github.com/neovim/nvim-lspconfig/)
- [nvim-treesitter main branch README](https://git.mzte.de/nvim-plugins/nvim-treesitter/src/branch/main)
- [Neovim release notes](https://releasebot.io/updates/neovim/neovim)

tmux と nvim をまとめて使える状態にする手順を書くね。その前に、さっき「たぶん」って言った treesitter の必須要件だけ README で確かめるよ。

結論：入れるものを入れて、`~/.config/nvim/init.lua`、`~/.tmux.conf`、`dev` スクリプトの3つを置けば、`dev` コマンド1発で Cursor 風の画面になるよ。Windows のネイティブでは tmux が動かないから、その場合は WSL2 (Ubuntu) 上でやってね。

## 完成イメージ

```
┌───────────────────────────┬──────────────┐
│ nvim                      │ AI           │
│  ├ nvim-tree (Space e)    │ (claude など) │
│  └ エディタ               │              │
├───────────────────────────┤              │
│ terminal                  │              │
└───────────────────────────┴──────────────┘
```

| Cursor         | tmux + nvim             |
| -------------- | ----------------------- |
| サイドバー     | nvim-tree (`Space` `e`) |
| Ctrl+P         | `Ctrl-p` (Telescope)    |
| Ctrl+Shift+F   | `Space` `g` (live_grep) |
| 下のターミナル | 左下ペイン              |
| Chat           | 右ペイン                |
| ウィンドウ復元 | `tmux attach`           |

## Step 1: ツールを入れる

必要なのは Neovim 0.11+、tmux、git、ripgrep、node、C コンパイラ、tree-sitter CLI。nvim-treesitter の main ブランチは、`tar` と `curl`（または `git`）、tree-sitter CLI 0.22.6 以降、C コンパイラが必須だったよ。「たぶん」が確定したね。

**macOS**

```bash
xcode-select --install          # Cコンパイラ (未導入なら)
brew install neovim tmux ripgrep git fnm
fnm install --lts               # node (シェルの設定は fnm の案内に従う)
npm i -g tree-sitter-cli
```

**Ubuntu / WSL2**

```bash
sudo apt update
sudo apt install -y tmux ripgrep git curl build-essential xclip
# apt の neovim は古いので公式 tarball を使う (arm64 なら nvim-linux-arm64)
curl -LO https://github.com/neovim/neovim/releases/latest/download/nvim-linux-x86_64.tar.gz
sudo tar -C /opt -xzf nvim-linux-x86_64.tar.gz
echo 'export PATH="$PATH:/opt/nvim-linux-x86_64/bin"' >> ~/.bashrc && source ~/.bashrc
# node は fnm か nvm で LTS を入れてから
npm i -g tree-sitter-cli
```

## Step 2: nvim の初回起動

```
mkdir -p ~/.config/nvim
init.lua を ~/.config/nvim/init.lua に保存（さっきの修正版）
        ↓
nvim を起動 → lazy.nvim が自動でプラグインを取得（数十秒）
        ↓
treesitter のパーサがバックグラウンドでコンパイルされる
        ↓
一度 :q して、もう一度 nvim を起動
        ↓
:checkhealth で ERROR が出ていないか見る
```

`unnamedplus` を入れたから、クリップボード連携も確認してね。`:checkhealth provider` の clipboard が OK ならいいよ。Linux/WSL で NG なら xclip か wl-clipboard が必要で、WSL では win32yank でも OK だよ。

## Step 3: LSP サーバを入れる

```bash
npm i -g typescript typescript-language-server pyright
```

`.ts` か `.py` を開いて `:checkhealth vim.lsp` を実行しよう。`ts_ls` / `pyright` が Enabled に出れば成功。

## Step 4: `~/.tmux.conf`

```tmux
set -g mouse on                                  # ペイン選択・リサイズをマウスで
set -g default-terminal "tmux-256color"
set -as terminal-features ",*:RGB"               # truecolor (tmux 3.2+)
set -sg escape-time 10                           # nvimのEsc遅延対策
set -g focus-events on                           # nvimの自動リロード用
set -g base-index 1
setw -g pane-base-index 1

bind | split-window -h -c "#{pane_current_path}"
bind - split-window -v -c "#{pane_current_path}"
bind r source-file ~/.tmux.conf \; display "reloaded"
```

## Step 5: Cursor 風レイアウトを1発で出す `dev`

`~/.local/bin/dev` として保存してね。

```bash
#!/usr/bin/env bash
# usage: dev [dir]
DIR="$(cd "${1:-$PWD}" && pwd)"
SESSION="dev-$(basename "$DIR")"

if ! tmux has-session -t "$SESSION" 2>/dev/null; then
  EDITOR_PANE=$(tmux new-session -d -s "$SESSION" -c "$DIR" -n main -P -F '#{pane_id}')
  AI_PANE=$(tmux split-window -h -l 35% -t "$EDITOR_PANE" -c "$DIR" -P -F '#{pane_id}')
  tmux split-window -v -l 25% -t "$EDITOR_PANE" -c "$DIR"   # 左下: ターミナル
  tmux send-keys -t "$EDITOR_PANE" 'nvim' C-m
  tmux send-keys -t "$AI_PANE" 'claude' C-m                  # 使ってなければ消してOK
  tmux select-pane -t "$EDITOR_PANE"
fi

if [ -n "$TMUX" ]; then tmux switch-client -t "$SESSION"; else tmux attach -t "$SESSION"; fi
```

```bash
chmod +x ~/.local/bin/dev     # PATH に ~/.local/bin が無ければ追加
cd ~/your-project && dev
```

## tmux の基本キー（prefix = `Ctrl-b` を押してから）

| 操作                      | キー                     |
| ------------------------- | ------------------------ |
| ペイン移動                | マウスクリック or `←↑↓→` |
| ペインを全画面に(戻す)    | `z`                      |
| 切断（nvim は動いたまま） | `d`                      |
| 再接続                    | `dev` か `tmux attach`   |
| 新しいウィンドウ          | `c`                      |
| nvim に Ctrl-b を送る     | `Ctrl-b` `Ctrl-b`        |

## ハマりどころ

| 症状                     | 原因と対処                                                         |
| ------------------------ | ------------------------------------------------------------------ |
| Esc 後にワンテンポ遅れる | `escape-time` が長い。上の conf で解決                             |
| 色がくすむ               | `terminal-features` の RGB 設定を確認                              |
| yank が OS に出ない      | `:checkhealth provider` を見て xclip などを入れる                  |
| ハイライトが付かない     | treesitter のコンパイル待ち。tree-sitter CLI と C コンパイラを確認 |
| 補完が出ない             | LSP サーバ未インストール。`:checkhealth vim.lsp` で確認            |

## 歴史豆知識

GNU screen（1987年）がターミナルの多重化を担っていて、tmux はその後継として2007年ごろ Nicholas Marriott が作ったんだ。ライセンスが BSD 系で、OpenBSD の標準ツールにも入ったよ。Esc 遅延の原因は、端末が「Esc + 文字」で矢印キーや Alt キーを送る古い仕様にあるの。Esc 単体か続きがあるかを待つため、tmux は既定で少し待つんだよね。

次のステップとしては、`vim-tmux-navigator` を入れると `Ctrl-h/j/k/l` で nvim と tmux のペインを行き来できて、もっと Cursor っぽくなるよ。

Sources:

- [nvim-treesitter main branch README (Requirements)](https://git.mzte.de/nvim-plugins/nvim-treesitter/src/branch/main)

結論は3つ。

1. 自動保存はデフォルトではされない。設定を足せば Cursor みたいにできるよ。
2. `dev` は保存すれば次の実行から有効。ただし今あるセッションには効かないから、作り直しが必要。
3. nvim の背景は透過できる。ハイライトの背景を `NONE` にすればいいよ。

## 1. 自動保存

デフォルトでは保存されないから、`Space w` か `:w` が必要。vi の祖先の `ed`（1970年前後）から、編集はメモリ上のバッファで行い、`:w` で初めてファイルに書く設計が続いているんだ。だから nvim は自動保存しないんだよね。

init.lua の Options あたりに足してね。

```lua
-- 自動保存
vim.opt.autowriteall = true
vim.api.nvim_create_autocmd({ "InsertLeave", "TextChanged", "FocusLost" }, {
  callback = function()
    if vim.bo.modifiable and vim.bo.buftype == "" and vim.api.nvim_buf_get_name(0) ~= "" then
      vim.cmd("silent! update")
    end
  end,
})
```

`buftype == ""` で通常のファイルだけが対象になるよ。nvim-tree や Telescope のバッファは保存しにいかない。

逆方向の「AI ペインが書き換えたファイルを nvim に反映する」ほうは、Neovim が `autoread` を既定でオンにしてる。tmux.conf の `focus-events on` のおかげで、ペインを戻した時に自動で再読込されるよ。

## 2. 設定やスクリプトを変えた時の反映

| 変えたもの         | 反映のしかた                                                                                 |
| ------------------ | -------------------------------------------------------------------------------------------- |
| `init.lua`         | nvim を再起動（`:q` → `nvim`）。`:source %` は二重読み込みになりやすいから非推奨             |
| `~/.tmux.conf`     | `Ctrl-b` `r`（さっき割り当てた）。`terminal-features` など一部は `tmux kill-server` で再起動 |
| `~/.local/bin/dev` | 保存すれば、次に打つ `dev` から有効                                                          |

`dev` はただのスクリプトで、実行のたびに読み直されるから `source` は要らないよ。ただし、スクリプトの中に「セッションがすでにあれば作らずに attach だけする」処理があるよね。レイアウトを変えた時は、古いセッションを消してから入り直してね。

```bash
tmux kill-session -t dev-プロジェクト名   # 中の nvim や claude も終了する
dev
```

kill する前に nvim の保存を忘れないでね。さっきの自動保存を入れておけば安心だよ。

## 3. nvim だけ背景が黒い問題

原因は、`termguicolors` が有効だと nvim がセルごとに RGB の背景色を明示して送ることだよ。それで端末の「デフォルト背景」が隠れちゃう。256色時代（`ctermbg=NONE` で透過できた頃）の感覚のままだと、24bit カラーで効かなくなるんだよね。`Normal` などの背景を `NONE` にすれば、nvim が「デフォルト背景」を指定するようになって透過するよ。

init.lua に追加してね。

```lua
-- 背景透過
local transparent_groups = {
  "Normal", "NormalNC", "NormalFloat", "FloatBorder",
  "SignColumn", "EndOfBuffer", "LineNr", "CursorLineNr", "FoldColumn",
}
local function make_transparent()
  for _, g in ipairs(transparent_groups) do
    local hl = vim.api.nvim_get_hl(0, { name = g, link = false })
    hl.bg = "NONE"
    hl.ctermbg = "NONE"
    vim.api.nvim_set_hl(0, g, hl)   -- 文字色は維持して背景だけ消す
  end
end
make_transparent()
vim.api.nvim_create_autocmd("ColorScheme", { callback = make_transparent })
```

- 最後の `ColorScheme` の行があるから、あとでカラースキームを入れ替えても透過が維持されるよ。
- nvim-tree は標準で `Normal` を継承するから、同じく透過するはず。黒く残ったら `:hi NvimTreeNormal` で確認してね。
- それでも黒いなら、tmux 側が `window-style` で背景を指定していないかも見てみて。

Cursor の画面に慣れてると、`:w` 忘れ事件が一番心臓に悪いからね。この設定でだいぶ楽になるはずだよ。

ペインの縮まらない件と Ctrl-j のトグルは手元の tmux で動作確認して、git まわりは最新のおすすめを調べてくるね。

tmux は手元にあったから、実際に動かして確かめるね。lazygit に公式のコミットメッセージ生成機能が入ったっぽいから、そこも確認するよ。

結論：3つとも解決できたよ。手元の tmux 3.4 で動かして確認した結果も入れてあるからね。

1. 縮まない原因は、`dev` が「80x24 の仮サイズ」で `%` を計算していたこと。サイズを明示すれば直る。
2. git は lazygit + gitsigns がおすすめ。コミットメッセージの自動生成は、Claude を呼ぶ小さなスクリプト `gcai` を lazygit のキーに割り当てれば作れるよ。
3. Ctrl-j のトグルは、ペインを別ウィンドウに退避させる `toggle-term` で再現できた。

## 1. ペインが縮まない件

tmux のバージョンは `tmux -V` で見てね。3.2 以上なら下のスクリプトが全部動くよ。

| 作り方                                | `5%` 指定の結果（右ペイン幅 / 下ペイン高さ）   |
| ------------------------------------- | ---------------------------------------------- |
| 仮サイズ 80x24 で作成 → 200x50 に拡大 | 64列 / 14行（約32% / 28%）。**小さくならない** |
| 作成時に `-x 200 -y 50` を指定        | 10列 / 2行（ほぼ5%）                           |

デタッチ状態のセッションは 80x24 で作られて、5% が 4列・1行になる。本物の端末にアタッチして拡大するとき、極小ペインが大きく膨らんじゃうんだ。`tput` で端末サイズを渡せば解決だよ。手動なら `Ctrl-b` `:` から `resize-pane -x 20`、`resize-pane -y 3` が使える。マウスで枠をドラッグしても、`-x 3` や `-y 1` までは縮んだよ。

## 2. `dev`（更新版）と `Ctrl-j` トグル

`dev` に、`-x -y` の明示と、各ペインへの目印（`@role`）を足したよ。

`~/.local/bin/dev`

```bash
#!/usr/bin/env bash
# usage: dev [dir]   Cursor風レイアウトを作って入る
DIR="$(cd "${1:-$PWD}" && pwd)"
SESSION="dev-$(basename "$DIR")"

if ! tmux has-session -t "$SESSION" 2>/dev/null; then
  # detached だと 80x24 で作られて % 指定が狂うので、端末サイズを明示する
  EDITOR_PANE=$(tmux new-session -d -x "$(tput cols)" -y "$(tput lines)" \
    -s "$SESSION" -c "$DIR" -n main -P -F '#{pane_id}')
  AI_PANE=$(tmux split-window -h -l 35% -t "$EDITOR_PANE" -c "$DIR" -P -F '#{pane_id}')
  TERM_PANE=$(tmux split-window -v -l 25% -t "$EDITOR_PANE" -c "$DIR" -P -F '#{pane_id}')

  # toggle-term が目印に使う
  tmux set-option -p -t "$EDITOR_PANE" @role editor
  tmux set-option -p -t "$AI_PANE"     @role ai
  tmux set-option -p -t "$TERM_PANE"   @role term

  tmux send-keys -t "$EDITOR_PANE" 'nvim' C-m
  tmux send-keys -t "$AI_PANE" 'claude' C-m   # 使ってなければ消してOK
  tmux select-pane -t "$EDITOR_PANE"
fi

if [ -n "${TMUX:-}" ]; then
  tmux switch-client -t "$SESSION"
else
  tmux attach -t "$SESSION"
fi
```

`~/.local/bin/toggle-term`

```bash
#!/usr/bin/env bash
# toggle-term: ターミナルペインを隠す/戻す (Cursor の Ctrl+J 風)
SESSION="${1:?session id required}"

pane_by_role() {
  tmux list-panes -s -t "$SESSION" -F '#{pane_id} #{@role}' \
    | awk -v r="$1" '$2 == r { print $1; exit }'
}

EDITOR_PANE=$(pane_by_role editor)
TERM_PANE=$(pane_by_role term)
[ -n "$EDITOR_PANE" ] && [ -n "$TERM_PANE" ] || exit 0

editor_win=$(tmux display -p -t "$EDITOR_PANE" '#{window_id}')
term_win=$(tmux display -p -t "$TERM_PANE" '#{window_id}')

if [ "$editor_win" = "$term_win" ]; then
  tmux break-pane -d -s "$TERM_PANE" -n _term                  # 隠す
  tmux select-pane -t "$EDITOR_PANE"
else
  tmux join-pane -v -l 25% -s "$TERM_PANE" -t "$EDITOR_PANE"   # 戻す
  tmux select-pane -t "$TERM_PANE"
fi
```

`~/.tmux.conf` に追記

```tmux
bind -n C-j run-shell "~/.local/bin/toggle-term '#{session_id}'"
bind g display-popup -E -w 90% -h 90% -d "#{pane_current_path}" lazygit   # prefix + g で lazygit
```

反映の手順はこうだよ。

```bash
chmod +x ~/.local/bin/{dev,toggle-term,gcai}
# tmux 内で Ctrl-b r（設定リロード）
tmux kill-session -t dev-プロジェクト名   # 一度だけ。@role は新しい dev でしか付かない
dev
```

動作確認の結果はこうだったよ。隠すと nvim が下まで広がって、ターミナルは `_term` ウィンドウへ退避した。退避中もシェルは動き続けるから、dev サーバを回してても止まらない。`Ctrl-j` をもう一度押すと元の高さに戻って、フォーカスもターミナルに移った。4回連続で往復してもレイアウトは崩れなかったよ。

注意点が2つあるよ。

- `Ctrl-j` を tmux が横取りするから、nvim の `<C-j>` やシェルの Ctrl-j（Enter 相当）は届かなくなる。前に勧めた `vim-tmux-navigator` を入れるなら、トグルのキーを `M-j` などに変えてね。
- 退避中は画面下のウィンドウ一覧に `_term` が出るけど、無害だよ。

## 3. Git のおすすめ

| 用途                                       | ツール                      | Cursor でいうと       |
| ------------------------------------------ | --------------------------- | --------------------- |
| stage / commit / push / branch / rebase    | **lazygit**（TUI）          | Source Control パネル |
| 行ごとの変更表示、hunk 単位の stage、blame | **gitsigns.nvim**           | ガターの差分表示      |
| 差分・履歴の閲覧                           | diffview.nvim（慣れてから） | Diff ビュー           |
| コミットメッセージ生成                     | **gcai**（下で作る）        | ✨ ボタン             |

lazygit は macOS なら `brew install lazygit`、Linux は GitHub の releases から入れてね。使うときは下ペインで `lazygit` と打つか、さっきの `Ctrl-b` `g` でポップアップを出せるよ。nvim 内で完結させたいなら、snacks.nvim に lazygit をフロート表示する機能があるから、あとで試すのもありだよ。

gitsigns は plugins に追加してね。

```lua
{ "lewis6991/gitsigns.nvim",
  config = function()
    local gs = require("gitsigns")
    gs.setup({
      on_attach = function(buf)
        local map = function(lhs, rhs) vim.keymap.set("n", lhs, rhs, { buffer = buf }) end
        map("]h", function() gs.nav_hunk("next") end)
        map("[h", function() gs.nav_hunk("prev") end)
        map("<leader>hp", gs.preview_hunk)   -- 変更のプレビュー
        map("<leader>hs", gs.stage_hunk)     -- hunk を stage
        map("<leader>hr", gs.reset_hunk)     -- hunk を破棄（元に戻る！）
        map("<leader>hb", gs.blame_line)     -- この行の blame
      end,
    })
  end },
```

## 4. コミットメッセージ自動生成（`gcai`）

Cursor は、stage したファイルの差分とリポジトリの履歴からメッセージを生成する仕組みだったよね。それに近いものを、stage 済み差分を Claude に渡すスクリプトで作るよ。

`~/.local/bin/gcai`

```bash
#!/usr/bin/env bash
# gcai: stage済みの差分からAIがコミットメッセージを作り、エディタで確認してからコミットする
set -euo pipefail

diff=$(git diff --cached --no-ext-diff)
if [ -z "$diff" ]; then
  echo "stage済みの変更がないよ (git add してね)" >&2
  exit 1
fi

msg=$(mktemp)
trap 'rm -f "$msg"' EXIT

printf '%s\n' "$diff" | claude -p --model haiku --no-session-persistence \
  "次のstage済みdiffから、Conventional Commits形式のコミットメッセージを日本語で1つだけ出力して。
1行目は72文字以内の要約。必要なら空行を挟んで箇条書きの本文。前置き・説明・コードブロックは付けないで。" \
  > "$msg"

git commit -e -F "$msg"   # エディタが開くので、確認・修正して保存すればコミット
```

nvim をコミット用のエディタにしてね。

```bash
git config --global core.editor nvim
```

lazygit のキーに割り当てるよ。`~/.config/lazygit/config.yml` に書いてね。

```yaml
customCommands:
  - key: "<c-g>"
    context: "files"
    description: "AI commit message (gcai)"
    output: terminal
    command: gcai
```

この書き方では `output: terminal` を使うことで、通常のターミナル上に `git commit` とエディタが出るから、メッセージを直してから確定できるよ。流れはこうなる。

```
lazygit で stage (space) → Ctrl-g → AI が下書き → nvim が開く → 直して :wq → コミット
```

`claude` を stub に差し替えた状態で、`dev` と `gcai` の動きは確認済みだよ。stage なしで実行した場合は、エラーメッセージを出して止まる。本物の Claude での生成結果は未確認だから、最初の数回はメッセージをよく見てね。

気をつけてほしいことが2つあるよ。

- diff が外部のモデルに送られるから、`.env` などの秘密情報は stage しないでね。
- 参考にしたブログの1つは、Anthropic 側の Agent SDK クレジットの変更を理由に、`claude -p` から `codex exec` に切り替えていたよ。`claude -p` の自動呼び出しが、自分のプランでどう扱われるかは確認してね。`gcai` の `claude -p` の行は、stdin を読める別の CLI に差し替えられるよ。

lazygit 側にも公式機能が来そうだよ。`git.commit.messageGeneratorCommand` を設定すると、commit メニューに「Generate Commit Message」が出るという PR（#5692）を見つけた。ただ、マージ・リリース済みか確認できなかったんだ。`lazygit --version` と公式 docs で確認して、入っていれば `gcai` の代わりに使えるかもね。

## 歴史豆知識

Git（2005年、Linus Torvalds）は、低レベルの plumbing コマンドの上に、人間向けの porcelain（`git commit` など）を載せる設計なんだ。lazygit や Neogit は、Emacs の Magit（2008年〜）のような「もう1つの porcelain」にあたるよ。Cursor の Source Control パネルも同じ立ち位置だね。

Sources:

- [Cursor Docs: Generate Commit Message](https://docs.cursor.com/features/generate-commit-message)
- [lazygit PR #5692: generate commit messages from a configured command](https://github.com/jesseduffield/lazygit/pull/5692)
- [Zenn: lazygit の files パネルで Ctrl+G から AI コミット（codex exec 版）](https://zenn.dev/i9wa4/articles/2026-05-14-lazygit-ai-commit-codex-exec)
- [snacks.nvim（lazygit 連携）](https://git.joshthomas.dev/mirrors/snacks.nvim)

見てみるね。Ctrl-j は、前回は `run-shell` を直接呼んだだけで、本物のキー入力は試してなかったんだ。今回は仮想端末でキーを送って確かめるよ。

Ctrl-j は本物のキー入力でも動いたよ。目印が無い場合のメッセージだけ、ログの出力順を間違えて見ていたから、そこをもう一度確認するね。

結論から言うね。大丈夫、順番にやれば全部できるよ。

1. 絶対値表示は `vim.opt.relativenumber = false` にすればOK。
2. Ctrl-j は、本物のキー入力でも手元では動いた。動かないなら、環境側の原因を切り分ける手順を下に書いたよ。
3. `gitsigns.lua` は場所はOKだけど、`return` と、init.lua 側に1行の追加が必要。
4. lazygit の stage は、荷造りのたとえで説明するね。

## 1. 行番号を絶対値にする

init.lua の Options をこう変えてね。

```lua
vim.opt.number = true
vim.opt.relativenumber = false   -- true から false に（この行を消してもOK）
```

再起動しなくても、nvim 上で `:set norelativenumber` と打てばすぐ試せるよ。

`number` と `relativenumber` を両方オンにすると、今いる行だけ絶対値で、周りは「今いる行からの距離」になる。それが「選んだ行が基準になる」ように見えた原因だよ。距離表示は `5j`（5行下へ）を使いやすくするために Vim 7.3（2010年）で入った機能だから、使わないなら外して大丈夫。

## 2. Ctrl-j をもう一度確認した結果

今回は、仮想端末（200x50）に tmux クライアントをつないで、本物の Ctrl-j（0x0A）を送って試したよ。前回は関数を直接呼んだだけだったからね。

| テスト                              | 結果                       |
| ----------------------------------- | -------------------------- |
| Ctrl-j を送信                       | 隠れた ✓                   |
| もう一度 Ctrl-j                     | 戻った ✓                   |
| `Ctrl-b` → `j`                      | 隠れて、もう一度で戻った ✓ |
| 目印（`@role`）が無い古いセッション | 何も起きない               |

手元の tmux 3.4 では動いたから、あなたの環境で動かないなら原因は次のどれかだと思う。

**切り分け手順**（tmux の中で）

1. `Ctrl-b` → `r` を押して、`reloaded` と出るか見る。
2. 下のペインでこの2つを実行する。

```bash
tmux list-keys -T root | grep C-j
tmux list-panes -s -F '#{pane_id} #{@role}'
```

| 結果                             | 意味                              | 対処                      |
| -------------------------------- | --------------------------------- | ------------------------- |
| 1つ目が何も出ない                | `.tmux.conf` の追記が読まれてない | 追記を確認して `Ctrl-b r` |
| 2つ目の role が空                | 古い `dev` で作ったセッション     | 下の「作り直し」をする    |
| 両方OKなのに Ctrl-j だけ効かない | キーが tmux に届いてない          | 下の原因を確認            |

**作り直し**

```bash
# Ctrl-b d で一度 tmux から抜けてから
tmux kill-session -t dev-プロジェクト名
dev
```

**キーが届かない原因**

- Cursor の統合ターミナルの中で動かしていると、`Ctrl+J` は Cursor 自身のパネル切替に使われて、ターミナルに届かないよ。本物のターミナルアプリで試してね。
- 日本語入力がオンの状態だと、IME が Ctrl+J を横取りすることがあるかも。英数モードでも試してみてね。

どっちの場合でも `Ctrl-b` → `j` なら届くよ。これ用に保険のバインドを足そうね。

`~/.tmux.conf` に追加

```tmux
bind j run-shell "~/.local/bin/toggle-term '#{session_id}'"
```

`toggle-term` の `[ -n "$EDITOR_PANE" ] ... || exit 0` の行は、次の形に置き換えてね。目印が無いとき、画面に理由が出るようになるよ。

```bash
if [ -z "$EDITOR_PANE" ] || [ -z "$TERM_PANE" ]; then
  tmux display-message "toggle-term: ペインの目印(@role)が無いよ。tmux kill-session → dev で作り直してね"
  exit 0
fi
```

## 3. `lua/plugins/gitsigns.lua` について

場所は合ってるよ。ただ、動かすには2つ条件があるの。

**条件1：ファイルの先頭に `return` をつける**

```lua
-- ~/.config/nvim/lua/plugins/gitsigns.lua
return {
  "lewis6991/gitsigns.nvim",
  config = function()
    local gs = require("gitsigns")
    gs.setup({
      on_attach = function(buf)
        local map = function(lhs, rhs) vim.keymap.set("n", lhs, rhs, { buffer = buf }) end
        map("]h", function() gs.nav_hunk("next") end)
        map("[h", function() gs.nav_hunk("prev") end)
        map("<leader>hp", gs.preview_hunk)
        map("<leader>hs", gs.stage_hunk)
        map("<leader>hr", gs.reset_hunk)
        map("<leader>hb", gs.blame_line)
      end,
    })
  end,
}
```

**条件2：init.lua が `plugins` フォルダを読むようにする**
今の init.lua はプラグインを直接リストに書く方式だから、このままだと別ファイルは無視されるの。最後に1行だけ足してね。

```lua
require("lazy").setup({
  { "nvim-tree/nvim-tree.lua", config = function() require("nvim-tree").setup({}) end },
  -- …既存のプラグインはそのまま…
  { import = "plugins" },   -- ★ これを最後に追加
})
```

nvim を再起動したら `:Lazy` で gitsigns が入ったか見てね。git 管理のフォルダでファイルを編集すると、変更した行の左に色つきの縦線が出るよ。出なかったら、init.lua と gitsigns.lua の中身をそのまま貼ってね。見て直すよ。

## 4. lazygit の「stage」を一から

**stage は荷造りみたいなもの**だよ。

```
 作業フォルダ ──stage(space)──▶ 箱(ステージ) ──commit──▶ 履歴 ──push──▶ GitHub
 編集したファイル           送りたいものだけ入れる      1回分の保存        みんなと共有
```

編集しただけでは、箱の外にあるの。箱に入れたものだけがコミットされるから、「このファイルは今回のコミットに入れる／入れない」を選べるんだ。

この「箱」は SVN などには無い Git の特徴で、正式名は index（昔は cache と呼ばれてた）。前に作った `gcai` が `git diff --cached` を使ってるのは、その名残だよ。

**画面のイメージ**

```
┌ 1 Status ───────┐┌ 右：選んだファイルの差分 ───┐
│ my-project main ││ - 古い行                    │
├ 2 Files ────────┤│ + 新しい行                  │
│▶ M src/app.ts   ││                             │
│  ?? notes.md    ││                             │
├ 3 Branches ─────┤│                             │
├ 4 Commits ──────┤│                             │
└ 5 Stash ────────┘└─────────────────────────────┘
```

Files の色は、**赤が未 stage、緑が stage 済み**だよ。`??` は Git がまだ知らない新しいファイルを表すの。

**基本の流れ**

| やること                                         | キー                         |
| ------------------------------------------------ | ---------------------------- |
| 上下に移動                                       | `j` / `k`（矢印でもOK）      |
| 選んだファイルを stage（もう一度押すと取り消し） | `space`                      |
| 全部まとめて stage                               | `a`                          |
| コミット（メッセージを打って Enter）             | `c`                          |
| AI にメッセージ案を作らせる                      | `Ctrl-g`                     |
| push / pull                                      | `P`（大文字）/ `p`（小文字） |
| キー一覧                                         | `?`                          |
| 終了                                             | `q`                          |

`Ctrl-g` は、stage してから押してね。stage が空だと `gcai` が「stage済みの変更がないよ」と止まるよ。

**練習用の安全な場所**を作っておくね。ここなら何を壊しても平気だよ。

```bash
mkdir ~/git-practice && cd ~/git-practice
git init
echo hello > a.txt
lazygit
```

`a.txt` が `??` で出るはず。そこで `space` を押すと緑になって、`c` を押してメッセージを打ち、Enter を押すとコミットできるよ。履歴は右下の Commits（4）で見られるの。

## 今日やること

初心者でも大丈夫だよ。いっぺんに全部やろうとしなくていいからね。

1. init.lua を直す（`relativenumber = false` と `{ import = "plugins" }`）。
2. `gitsigns.lua` の先頭に `return` を付ける。
3. tmux の切り分けをやる（`Ctrl-b r`、診断2コマンド）。
4. `~/git-practice` で lazygit の stage → commit を1回やってみる。

詰まったところは、画面に出たメッセージをそのまま貼ってね。そこから一緒に直そう。

結論：Cursor から nvim + tmux に移るための土台は、ほぼ作り終わったよ。残りは「あなたの環境での確認」が3つだけ。

## 全体の流れ

```
①マウスと init.lua → ②導入手順+tmuxレイアウト → ③保存・透過 → ④pane/git/Ctrl-j → ⑤行番号・gitsigns・lazygit入門
```

## やってきたこと

| #   | 質問                                                         | やったこと                                                                                                                                                                                                                                                                                      |
| --- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | マウスを使いたい / init.lua の使い方                         | `vim.opt.mouse = "a"` を追加（0.10 以降はデフォルトで有効）。init.lua の問題点を修正：`require("lspconfig")` は非推奨で `vim.lsp.config` / `vim.lsp.enable` へ、LSP サーバは別途インストールが必要、treesitter は `main` ブランチで書き方が別物、nvim-tree の `setup` 追加、cmp の snippet 設定 |
| 2   | 使える状態までの手順 + tmux で Cursor 風に                   | ツール導入（nvim 0.11+、tmux、ripgrep、node、C コンパイラ、tree-sitter CLI）、初回起動の流れ、LSP サーバ導入、`.tmux.conf`、`dev` スクリプトで「nvim / AI / ターミナル」の3ペインを1コマンドで作成                                                                                              |
| 3   | 自動保存 / 設定の反映 / 背景透過                             | 自動保存の autocmd、変更の反映方法の表、`nvim_set_hl` で背景を `NONE` にして透過（実際に動いたと聞けたよ）                                                                                                                                                                                      |
| 4   | ペインが縮まない / git / Ctrl-j                              | 原因は「仮サイズ 80x24 で % を計算していた」こと。`dev` に `-x -y` を追加。git は lazygit + gitsigns、AI コミットメッセージは `gcai`、Ctrl-j は `toggle-term` で実装                                                                                                                            |
| 5   | 絶対行番号 / Ctrl-j 再確認 / gitsigns.lua / lazygit の stage | `relativenumber = false`。Ctrl-j を仮想端末で本物のキー入力として再テスト。`gitsigns.lua` には `return` と `{ import = "plugins" }` が必要。lazygit の stage を荷造りのたとえで解説                                                                                                             |

## 作ったファイル

| ファイル       | 置き場所                      | 役割                                                                   |
| -------------- | ----------------------------- | ---------------------------------------------------------------------- |
| `init.lua`     | `~/.config/nvim/`             | nvim 本体の設定                                                        |
| `gitsigns.lua` | `~/.config/nvim/lua/plugins/` | 変更行の表示・hunk 操作                                                |
| `.tmux.conf`   | `~/`                          | マウス、色、Esc 遅延対策、`Ctrl-j` / `Ctrl-b j`、`Ctrl-b g` で lazygit |
| `dev`          | `~/.local/bin/`               | Cursor 風の3ペインを作って入る                                         |
| `toggle-term`  | `~/.local/bin/`               | ターミナルペインの隠す/戻す                                            |
| `gcai`         | `~/.local/bin/`               | stage 済み差分から AI がコミットメッセージを作る                       |
| `config.yml`   | `~/.config/lazygit/`          | lazygit で `Ctrl-g` を `gcai` に割り当て                               |

## 確認できたこと / できてないこと

| 項目                                                    | 状態                                                              |
| ------------------------------------------------------- | ----------------------------------------------------------------- |
| tmux のペイン比率、Ctrl-j のトグル、`dev`               | 手元の tmux 3.4 で動作確認済み（Ctrl-j は本物のキー入力でも確認） |
| `gcai` の仕組み                                         | `claude` を偽物に差し替えた状態で確認済み                         |
| `gcai` を本物の Claude で動かした結果                   | **未確認**。最初の数回はメッセージをよく見てね                    |
| `claude -p` の課金・利用枠の扱い                        | **未確認**。自分のプランで確認してね                              |
| lazygit の公式機能 `git.commit.messageGeneratorCommand` | **未確認**。PR は見つけたけど、リリース済みか分からなかった       |
| あなたの環境での Ctrl-j                                 | **未解決**。手元では動いたから、環境側の原因を切り分け中          |

## 残りの確認3つ

1. **Ctrl-j**：`Ctrl-b r` を押して、`tmux list-keys -T root | grep C-j` と `tmux list-panes -s -F '#{pane_id} #{@role}'` の結果を教えてね。
2. **gitsigns.lua**：先頭の `return` と、init.lua の `{ import = "plugins" }` を確認してね。
3. **lazygit の練習**：`~/git-practice` で stage → commit を1回やってみてね。

init.lua の最新版が分かりにくくなってきたら、全部まとめ直した完成版を作るよ。ドキュメントにして残したければ、それも言ってね。
