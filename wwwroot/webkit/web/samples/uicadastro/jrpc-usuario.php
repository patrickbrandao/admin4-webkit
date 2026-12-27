<?php

	// Janela de edicao de usuario carregada por jrpc() a partir da lista (01-lista-acoes.php).
	// Nas telas de producao este e' o padrao: PHP prepara $me e os valores, o <script> cria a
	// janela e os blocos HTML ficam no mesmo arquivo.

	$users = array(
		0 => array('user' => '',        'umode' => 1, 'level' => 5,  'status' => 1, 'comment' => ''),
		1 => array('user' => 'admin',   'umode' => 0, 'level' => 25, 'status' => 1, 'comment' => 'Conta principal'),
		2 => array('user' => 'helena',  'umode' => 0, 'level' => 20, 'status' => 1, 'comment' => 'Coordenação de redes'),
		3 => array('user' => 'marcos',  'umode' => 1, 'level' => 12, 'status' => 1, 'comment' => 'Suporte de segundo nível'),
		4 => array('user' => 'beatriz', 'umode' => 1, 'level' => 10, 'status' => 1, 'comment' => 'Suporte de primeiro nível'),
		5 => array('user' => 'otavio',  'umode' => 1, 'level' => 8,  'status' => 0, 'comment' => 'Afastado até março'),
		6 => array('user' => 'painel',  'umode' => 2, 'level' => 1,  'status' => 1, 'comment' => 'Conta do painel da recepção'),
		7 => array('user' => 'auditor', 'umode' => 2, 'level' => 5,  'status' => 1, 'comment' => 'Acesso somente leitura')
	);
	$id = isset($_REQUEST['id']) ? (int)$_REQUEST['id'] : 0;
	if(!isset($users[$id])) $id = 0;
	$user = $users[$id];

	// identificador unico: permite abrir uma janela por usuario
	$me = 'user_edit_'.$id;

?>
<script>

	wide('<?php echo $me; ?>', {
		title: <?php echo json_encode($id ? 'Editar usuário - <b>'.$user['user'].'</b>' : 'Novo usuário'); ?>,
		icon: 'user-edit',
		width: 480, height: 320,
		resizable: false, scroll: false,
		html: stdlib.cut_html('<?php echo $me; ?>_html'),
		onload: function(){
			uform('<?php echo $me; ?>_form', {
				style: 'win7',
				values: <?php echo json_encode($user); ?>,
				fields: {
					user: { domid: '<?php echo $me; ?>_user', type: 'user', width: 240, readonly: <?php echo $id ? 'true' : 'false'; ?> },
					umode: {
						domid: '<?php echo $me; ?>_umode', type: 'select', width: 240, autoselect: true,
						menu: {
							root:    { label: 'Administrador', icon: 'king', value: 0 },
							support: { label: 'Suporte', icon: 'geek', value: 1 },
							viewer:  { label: 'Visualizador', icon: 'eye', value: 2 }
						}
					},
					level: { domid: '<?php echo $me; ?>_level', type: 'slider', min: 1, max: 25, interval: 1, width: 240 },
					status: { domid: '<?php echo $me; ?>_status', type: 'checkbox', label: 'Ativo' },
					comment: { domid: '<?php echo $me; ?>_comment', type: 'textarea', width: 240, height: 70, resize: false, validation: {optional: true} },
					_s: { domid: '<?php echo $me; ?>_submit', type: 'submit', label: 'Salvar', icon: 'save', style: 'win7' }
				},
				dataset: {
					url: '/web/samples/uicadastro/json-uicadastro.php',
					data: { console: 'save', id: <?php echo $id; ?> }
				},
				onsetreply: function(_nid, _json){
					if(!_json.success) return;
					wide_close('<?php echo $me; ?>');
					jtable_refresh('users_list');
				}
			});
		}
	});

</script>

<div id="<?php echo $me; ?>_html">
	<table style="width:100%;" cellpadding="4">
		<tr><td width="36%" height="10"></td><td></td></tr>
		<tr><td align="right">Usuário:</td><td><div id="<?php echo $me; ?>_user"></div></td></tr>
		<tr><td align="right">Perfil:</td><td><div id="<?php echo $me; ?>_umode"></div></td></tr>
		<tr height="36"><td align="right">Nível:</td><td><div id="<?php echo $me; ?>_level"></div></td></tr>
		<tr><td align="right" valign="top">Comentário:</td><td><div id="<?php echo $me; ?>_comment"></div></td></tr>
		<tr><td></td><td><div id="<?php echo $me; ?>_status"></div></td></tr>
	</table>
	<div style="position:absolute;bottom:0px;height:26px;left:0px;right:0px;"><div id="<?php echo $me; ?>_submit" style="float:right;"></div></div>
</div>
