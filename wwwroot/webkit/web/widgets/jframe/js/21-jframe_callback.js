

	// Registrar funcoes de callback
	cm_register_object_callback('jframe', jframe_component_get);
	cm_register_reply_callback('jframe', jframe_reply);
	cm_register_clean_callback('jframe', jframe_clean);
	cm_register_cleanup_callback('jframe', jframe_cleanup);

	cm_register_object_callback('jframe_frm', jframe_frm_component_get);
	cm_register_reply_callback('jframe_frm', jframe_frm_reply);
	cm_register_clean_callback('jframe_frm', jframe_frm_clean);
	cm_register_cleanup_callback('jframe_frm', jframe_frm_cleanup);

