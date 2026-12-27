<?php
	// @title: Janela AgentSessionView
	// @description: Imita a janela AgentSessionView do MinUI (420x340): cabeçalho com título, caminho e abas; chat da sessão num poço rolável (prompt de sistema, mensagem do usuário, resposta com chamada de ferramenta) e rodapé de status com modelo e esforço. Feita com os estilos xwhite (claro) e xblack (escuro). As abas alternam com um clique.
	// @stage: 460
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// posicao do palco na pagina, para colocar as janelas sobre os fundos claro/escuro
	// var _stage = document.getElementById('asv_stage').getBoundingClientRect();
	// var _top = _stage.top + window.scrollY + 40;
	// var _left = _stage.left + window.scrollX;

	// icones das abas (lucide: message-square, list-tree, braces)
	var _ico = {
		chat: '<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/>',
		tree: '<path d="M8 5h13"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="M3 10a2 2 0 0 0 2 2h3"/><path d="M3 5v12a2 2 0 0 0 2 2h3"/>',
		code: '<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>'
	};
	var _svg = function(_p, _s){
		return '<svg width="' + _s + '" height="' + _s + '" viewBox="0 0 24 24">' + _p + '</svg>';
	};
	var _chev = '<svg class="asv-chev" width="8" height="6" viewBox="0 0 8 6"><path d="M1 1.5 4 4.5 7 1.5"/></svg>';

	// titulo: texto + caminho + abas + separador
	var _title = ''
		+ '<span class="asv-t">The /v1/models endpoint returns duplicated entries when two providers expose the same model</span>'
		+ '<span class="asv-path">Claude Code &middot; ses_19093684</span>'
		+ '<span class="asv-tabs">'
		+	'<button class="asv-btn asv-on" title="Chat" onclick="asv_tab(this)">' + _svg(_ico.chat, 13) + '</button>'
		+	'<button class="asv-btn" title="Detalhes" onclick="asv_tab(this)">' + _svg(_ico.tree, 13) + '</button>'
		+	'<button class="asv-btn" title="Inspetor" onclick="asv_tab(this)">' + _svg(_ico.code, 13) + '</button>'
		+ '</span>'
		+ '<span class="asv-sep"></span>';

	// conteudo: poco com o chat + rodape de status
	var _html = ''
		+ '<div class="asv">'
		+	'<div class="asv-well"><div class="asv-scroll">'
				// prompt de sistema (recolhido)
		+		'<div class="asv-sys">'
		+			'<svg class="asv-caret" width="12" height="12" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>'
		+			'<svg width="13" height="13" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>'
		+			'<span class="asv-sys-t">System prompt</span>'
		+			'<span class="asv-sys-n">102 caracteres</span>'
		+		'</div>'
				// mensagem do usuario
		+		'<div class="asv-me"><div class="asv-bubble">The /v1/models endpoint returns duplicated entries when two providers expose the same model. Fix it.</div></div>'
				// resposta do assistente
		+		'<div class="asv-bot">'
		+			'<div class="asv-avatar"><svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg></div>'
		+			'<div class="asv-bot-body">'
		+				'<div class="asv-think">'
		+					'<svg width="13" height="13" viewBox="0 0 24 24"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/></svg>'
		+					'Pensou por 1,1s' + _chev
		+				'</div>'
		+				'<p class="asv-text">I\'ll find where the model list is built.</p>'
		+				'<span class="asv-tool">'
		+					'<svg width="12" height="12" viewBox="0 0 24 24"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>'
		+					'<b>Usou Grep</b><code>listModels</code>'
		+				'</span>'
		+				'<div class="asv-dots"><i></i><i></i><i></i></div>'
		+			'</div>'
		+		'</div>'
		+	'</div></div>'
			// rodape: status + modelo + esforco
		+	'<div class="asv-foot">'
		+		'<span class="asv-status"><i class="asv-grid"><b></b><b></b><b></b><b></b></i>'
		+			'<span class="asv-status-t">Aguardando o provedor &middot; 2 req. &middot; 1 chamadas de ferramenta</span></span>'
		+		'<span class="asv-gap"></span>'
		+		'<span class="asv-model"><span>Claude Max / claude-haiku-4-5</span>' + _chev + '</span>'
		+		'<span class="asv-effort">High' + _chev + '</span>'
		+	'</div>'
		+ '</div>';

	// abas: so marca a selecionada (demonstracao)
	window.asv_tab = function(_btn){
		var _all = _btn.parentNode.getElementsByTagName('button');
		for(var _i = 0; _i < _all.length; _i++) _all[_i].className = 'asv-btn';
		_btn.className = 'asv-btn asv-on';
		return false;
	};

	// 420x340 no total: conteudo de 404x294 + moldura do estilo (16x46)
	var _cfg = function(_style, _x){
		return {
			style: _style, icon: 'asv-app',
			width: 404, height: 294,
			x: _x, y: 72,
			minimize: 0,
			title: _title, html: _html
		};
	};
	var _wl = wide('asv_light', _cfg('xwhite', 120));
	var _wd = wide('asv_dark',  _cfg('xblack', 580));

	// cabecalho em linha flexivel (titulo, caminho, abas)
	document.getElementById(wide_list[_wl]._title_id).className += ' asv-head';
	document.getElementById(wide_list[_wd]._title_id).className += ' asv-head';

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<style>
	/* paleta (copiada dos tokens do MinUI) */
	div.wide_style_xwhite {
		--asv-chip: #f0f0ee; --asv-chip-line: rgba(0, 0, 0, 0.08); --asv-s3: #e8e8e5;
		--asv-well: #f3f3f1; --asv-well-line: rgba(0, 0, 0, 0.08); --asv-line: rgba(0, 0, 0, 0.08);
		--asv-grid: #8a8a93; --asv-mint: #15803d; --asv-mint-text: #14693a; --asv-action: rgba(0, 0, 0, 0.05);
		--asv-bubble: #2563eb; --asv-on-bubble: #ffffff;
		--asv-text: #18181b; --asv-body: #3f3f46; --asv-muted: #6b6b74; --asv-faint: #85858e; --asv-ghost: #9a9aa3;
	}
	div.wide_style_xblack {
		--asv-chip: #1b1b1e; --asv-chip-line: rgba(255, 255, 255, 0.08); --asv-s3: #232327;
		--asv-well: #1a1a1d; --asv-well-line: rgba(255, 255, 255, 0.07); --asv-line: rgba(255, 255, 255, 0.08);
		--asv-grid: #9a9aa0; --asv-mint: #7fe0a8; --asv-mint-text: #c9f5da; --asv-action: rgba(255, 255, 255, 0.05);
		--asv-bubble: rgb(20, 77, 55); --asv-on-bubble: #ffffff;
		--asv-text: #ededed; --asv-body: #c4c4c9; --asv-muted: #8e8e94; --asv-faint: #6a6a70; --asv-ghost: #5e5e64;
	}

	/* icone do app (glifo laranja num chip) */
	div.wide_minui .sm-asv-app {
		background-size: 14px 14px;
		background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23D97757' d='M12 1.5l2.6 7.9 7.9 2.6-7.9 2.6-2.6 7.9-2.6-7.9-7.9-2.6 7.9-2.6z'/%3E%3C/svg%3E");
	}

	/* svg de traco (lucide) */
	div.wide_minui .asv svg path, div.wide_minui .asv svg rect, div.wide_minui .asv svg circle,
	div.wide_minui .asv-head svg path {
		fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
	}
	div.wide_minui svg.asv-chev path { stroke-width: 1.3; }

	/* ---------- cabecalho */
	div.wide_minui div.wide_title.asv-head {
		display: flex; align-items: center; gap: 8px;
		right: 32px; /* abre espaco até o botão fechar */
	}
	div.wide_minui .asv-t, div.wide_minui .asv-path { pointer-events: none; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	div.wide_minui .asv-t { flex: 0 1 auto; min-width: 0; font-size: 12px; font-weight: 600; }
	div.wide_minui .asv-path {
		flex: 1 1 0; min-width: 60px;
		font-family: ui-monospace, 'SF Mono', Menlo, monospace; font-size: 11px; font-weight: 400;
		color: var(--asv-ghost);
	}
	div.wide_minui .asv-tabs { display: inline-flex; gap: 2px; flex: 0 0 auto; margin-left: auto; }
	div.wide_minui button.asv-btn {
		display: inline-flex; align-items: center; justify-content: center;
		width: 22px; height: 22px; padding: 0; margin: 0; border: none; border-radius: 6px;
		background: transparent; color: var(--asv-faint); cursor: default;
	}
	div.wide_minui button.asv-btn:hover, div.wide_minui button.asv-btn.asv-on { background: var(--asv-action); color: var(--asv-text); }
	div.wide_minui .asv-sep { flex: 0 0 auto; width: 1px; height: 14px; margin: 0 2px; background: var(--asv-chip-line); pointer-events: none; }

	/* ---------- conteudo */
	div.wide_minui div.asv {
		display: flex; flex-direction: column;
		width: 100%; height: 100%;
		font-size: 14px; line-height: 1.5; color: var(--asv-text);
	}

	/* poco rolavel */
	div.wide_minui div.asv-well {
		position: relative; flex: 1 1 0; min-height: 0;
		margin: 0; border-radius: 8px;
		background: var(--asv-well);
		box-shadow: inset 0 0 0 1px var(--asv-well-line);
	}
	div.wide_minui div.asv-scroll { height: 100%; overflow-y: auto; box-sizing: border-box; padding: 14px; border-radius: 8px; }
	div.wide_minui div.asv-scroll > div + div { margin-top: 16px; }

	/* prompt de sistema */
	div.wide_minui div.asv-sys {
		display: flex; align-items: center; gap: 8px;
		padding: 6px 10px; border-radius: 6px;
		border: 1px solid var(--asv-line); background: var(--asv-chip);
		font-size: 13px; color: var(--asv-body);
	}
	div.wide_minui .asv-caret { color: var(--asv-muted); }
	div.wide_minui .asv-sys-t { flex: 1 1 auto; min-width: 0; font-weight: 500; color: var(--asv-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	div.wide_minui .asv-sys-n { flex: 0 0 auto; font-size: 11px; color: var(--asv-muted); }

	/* mensagem do usuario */
	div.wide_minui div.asv-me { display: flex; justify-content: flex-end; }
	div.wide_minui div.asv-bubble {
		box-sizing: border-box; max-width: 80%; padding: 8px 14px;
		border-radius: 16px 16px 6px 16px;
		background: var(--asv-bubble); color: var(--asv-on-bubble);
		font-size: 14px; white-space: pre-wrap; word-wrap: break-word;
	}

	/* resposta */
	div.wide_minui div.asv-bot { display: flex; gap: 10px; }
	div.wide_minui div.asv-avatar {
		flex: 0 0 auto; width: 28px; height: 28px; margin-top: 2px;
		display: flex; align-items: center; justify-content: center;
		border-radius: 50%; background: var(--asv-s3); color: var(--asv-body);
	}
	div.wide_minui div.asv-bot-body { flex: 1 1 auto; min-width: 0; }
	div.wide_minui div.asv-bot-body > * + * { margin-top: 8px; }
	div.wide_minui div.asv-think { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--asv-muted); }
	div.wide_minui p.asv-text { margin: 0; font-size: 14px; line-height: 1.625; color: var(--asv-body); }
	div.wide_minui span.asv-tool {
		display: inline-flex; align-items: center; gap: 6px; max-width: 100%;
		padding: 2px 10px; border-radius: 999px;
		border: 1px solid var(--asv-line); background: var(--asv-chip);
		font-size: 12px; color: var(--asv-body);
	}
	div.wide_minui span.asv-tool b { font-weight: 500; }
	div.wide_minui span.asv-tool code { font-family: ui-monospace, 'SF Mono', Menlo, monospace; color: var(--asv-muted); overflow: hidden; text-overflow: ellipsis; }

	/* reticencias animadas */
	div.wide_minui div.asv-dots { display: flex; gap: 4px; padding: 4px 0; }
	div.wide_minui div.asv-dots i { width: 6px; height: 6px; border-radius: 50%; background: var(--asv-faint); animation: asv-bounce 1s infinite; }
	div.wide_minui div.asv-dots i:nth-child(2) { animation-delay: 120ms; }
	div.wide_minui div.asv-dots i:nth-child(3) { animation-delay: 240ms; }
	@keyframes asv-bounce {
		0%, 100% { transform: translateY(-25%); animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }
		50% { transform: none; animation-timing-function: cubic-bezier(0, 0, 0.2, 1); }
	}

	/* rodape de status */
	div.wide_minui div.asv-foot {
		display: flex; align-items: center; gap: 10px;
		flex: 0 0 auto; height: 32px; padding: 0 8px 0 12px;
		font-size: 11px; font-weight: 500; white-space: nowrap;
	}
	div.wide_minui .asv-status { display: inline-flex; align-items: center; gap: 7px; min-width: 0; flex: 0 1 auto; color: var(--asv-mint-text); }
	div.wide_minui .asv-status-t { overflow: hidden; text-overflow: ellipsis; }
	div.wide_minui .asv-grid { position: relative; flex: 0 0 auto; width: 8.5px; height: 8.5px; color: var(--asv-mint); }
	div.wide_minui .asv-grid b { position: absolute; width: 3.5px; height: 3.5px; background: currentColor; }
	div.wide_minui .asv-grid b:nth-child(2) { left: 5px; }
	div.wide_minui .asv-grid b:nth-child(3) { top: 5px; }
	div.wide_minui .asv-grid b:nth-child(4) { left: 5px; top: 5px; }
	div.wide_minui .asv-gap { flex: 1 1 0; min-width: 4px; }
	div.wide_minui .asv-model { display: inline-flex; align-items: center; gap: 5px; min-width: 0; flex: 0 4 auto; color: var(--asv-muted); }
	div.wide_minui .asv-model > span { overflow: hidden; text-overflow: ellipsis; }
	div.wide_minui .asv-effort { display: inline-flex; align-items: center; gap: 5px; flex: 0 0 auto; color: var(--asv-faint); }
	div.wide_minui svg.asv-chev { flex: 0 0 auto; }
</style>

<!-- 
<div id="asv_stage" style="display:flex; gap:0; margin:0; height:420px;">
	<div style="flex:0 0 460px; background:#f5f5f2;"></div>
	<div style="flex:1 1 auto; background:#070707;"></div>
</div>
 -->

<div class="demo-row"><button type="button" class="demo-button" onclick="wide_closeall();">Fechar todas as janelas</button></div>

<!-- //@html-end -->
