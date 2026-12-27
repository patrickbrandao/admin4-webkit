// Registro no barramento de componentes

	cm_register_object_callback('jtree', jtree_component_get);
	cm_register_reply_callback('jtree', jtree_reply);
	cm_register_clean_callback('jtree', jtree_clean);
	cm_register_cleanup_callback('jtree', jtree_cleanup);
