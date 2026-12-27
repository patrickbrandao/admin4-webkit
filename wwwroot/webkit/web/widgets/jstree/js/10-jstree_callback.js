

	// Registrar funcoes de callback
	cm_register_object_callback('jstree', jstree_component_get);
	cm_register_reply_callback('jstree', jstree_reply);
	cm_register_clean_callback('jstree', jstree_clean);
	cm_register_cleanup_callback('jstree', jstree_cleanup);

