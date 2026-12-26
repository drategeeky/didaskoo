const LANG_STORAGE_KEY = 'didaskoo_lang';

const I18N = {
  en: {
    titleHome: 'Didaskoo',
    titleFeed: 'Didaskoo — Demos',
    navAbout: 'About',
    navDownload: 'Download',
    createAccount: 'Create account',
    signIn: 'Sign in',
    continueGoogle: 'Continue with Google',
    continueApple: 'Continue with Apple',
    or: 'or',
    aboutKicker: 'About Didaskoo',
    aboutTitle: 'Learn fashion trades. Master every gesture.',
    aboutText:
      'Didaskoo is the platform dedicated to fashion trades, offering short practical demos and structured courses across pattern making, couture, tailoring, embroidery, leather goods, millinery, and more. Every designer and fashion artisan can share their craft and pass on their savoir-faire to a passionate community.',
    downloadKicker: 'Download',
    downloadTitle: 'Take Didaskoo everywhere.',
    downloadText:
      'Get Didaskoo on your phone and discover fashion trade demos, ateliers, and courses anywhere.',
    iosSub: 'Download on the',
    androidSub: 'Get it on',
    appComingSoon: 'The Didaskoo app will be available soon!',
    copyright: '© 2026 Didaskoo. All rights reserved.',
    signOut: 'Sign out',
    signOutConfirmTitle: 'Sign out?',
    signOutConfirmText: 'Are you sure you want to leave Didaskoo?',
    openApp: 'Open app',
    openInAppTitle: 'Open in app',
    openInAppText:
      'Open the Didaskoo app to like, comment, explore fashion trade courses, and unlock the full experience.',
    openInAppCta: 'Open in app',
    openInAppContinue: 'Continue watching',
    navFeed: 'Feed',
    navProfile: 'Profile',
    navMessages: 'Messages',
    navNotifications: 'Notifications',
    navCourses: 'Courses',
    navSettings: 'Settings',
    modifyProfile: 'Modify profile',
    saveChanges: 'Save changes',
    cancel: 'Cancel',
    profileUpdated: 'Profile updated!',
    profileTabShorts: 'Demos',
    demoSingle: 'demo',
    demoPlural: 'demos',
    postShort: 'Post demo',
    addCourse: 'Add course',
    postShortComingSoon: 'Demo posting is coming soon!',
    addCourseComingSoon: 'Fashion course creation is coming soon!',
    avatarModifyLabel: 'Modify profile picture',
    avatarResize: 'Resize',
    avatarTakePhoto: 'Take a new one',
    avatarFromLibrary: 'Update from library',
    avatarResizeTitle: 'Resize photo',
    avatarResizeHint: 'Drag to reposition and zoom to fit.',
    avatarNoPhotoYet: 'Upload a photo first before resizing.',
    avatarUpdated: 'Profile picture updated!',
    avatarUploadFailed: 'Could not update profile picture.',
    profileShortsEmpty: 'No demos posted yet.',
    profileCoursesEmpty: 'No courses published yet.',
    profileTabSaved: 'Saved',
    profileSavedEmpty: 'No saved demos yet.',
    comingSoon: 'Coming soon',
    backToFeed: 'Back to Demos',
    profileStudents: 'Students',
    profileDefaultName: 'Didaskoo Creator',
    messagesPlaceholder:
      'Connect with fashion artisans, designers, and enthusiasts to share techniques and projects inside Didaskoo soon.',
    notificationsPlaceholder:
      'You’re all caught up. Updates on new fashion demos, courses, and replies will appear here.',
    coursesPlaceholder:
      'You haven’t followed any fashion courses yet. Courses you follow will appear here.',
    searchPlaceholder: 'Search fashion trades, courses, creators...',
    searchTabProfiles: 'Profiles',
    searchTabHashtags: 'Trades',
    searchCoursesEmpty: 'No fashion courses found yet.',
    searchProfilesEmpty: 'No fashion creators or members match your search.',
    searchProfilesLoading: 'Searching profiles...',
    searchHashtagsEmpty: 'No fashion trades match your search.',
    searchForQuery: 'Search for',
    searchSuggestionsLoading: 'Searching...',
    subscribe: 'Follow this course',
    subscribed: 'Following',
    courseBy: 'By',
    courseAbout: 'About this course',
    courseLessons: 'Lessons',
    courseStudentSingle: 'student',
    courseStudentPlural: 'students',
    courseNotFound: 'Course not found.',
    viewCourse: 'View course',
    commentsTitle: 'Comments',
    commentsEmpty: 'No comments yet. Share an atelier tip or question!',
    commentsPlaceholder: 'Add a comment...',
    commentsLoading: 'Loading comments...',
    commentSend: 'Post',
    seeMore: 'See more',
    descriptionTitle: 'Description',
    clearSearch: 'Clear search',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    pullToRefresh: 'Pull to refresh',
    releaseToRefresh: 'Release to refresh',
    refreshing: 'Refreshing...',
    tryToday: 'Try in the atelier',
    save: 'Save',
    saved: 'Saved',
    scrollHint: 'Scroll ↓',
    topHint: 'Top ↑',
    authTitleSignup: 'Create your account',
    authTitleSignin: 'Welcome back',
    authTitleForgot: 'Reset your password',
    authSubtitleForgot: 'Enter your email or username and we’ll send you a reset link.',
    authTitleReset: 'Set a new password',
    authSubtitleReset: 'Choose a new password for your Didaskoo account.',
    forgotPassword: 'Forgot password?',
    sendResetLink: 'Send reset link',
    updatePassword: 'Update password',
    backToSignin: 'Back to sign in',
    newPasswordPlaceholder: 'New password (min. 6 characters)',
    confirmNewPasswordPlaceholder: 'Confirm new password',
    resetEmailSent: 'Check your email for a password reset link.',
    resetAccountNotFound: 'No account found with that email or username.',
    passwordUpdated: 'Password updated! Signing you in...',
    emailAlreadyRegistered: 'This email is already registered. Try signing in instead.',
    completeProfileTitle: 'Finish creating your account',
    back: '← Back',
    emailLabel: 'Email',
    usernameLabel: 'Username',
    usernamePlaceholder: 'Choose a username',
    usernameChecking: 'Checking availability...',
    usernameAvailable: 'Username is available',
    usernameTaken: 'Username is already taken',
    usernameInvalid: '3–24 characters: letters, numbers, . or _',
    usernameCheckFailed: 'Could not verify username availability.',
    nameLabel: 'Name',
    namePlaceholder: 'Full name',
    bioLabel: 'Bio',
    bioPlaceholder: 'Share your fashion trade, atelier, or what you love creating...',
    dobLabel: 'Date of birth',
    passwordLabel: 'Password',
    confirmPasswordLabel: 'Confirm password',
    confirmPasswordPlaceholder: 'Confirm password',
    authSwitchToSignin: 'Already have an account? Sign in',
    authSwitchToSignup: 'New to Didaskoo? Create account',
    emailPlaceholder: 'Email',
    emailOrUsernamePlaceholder: 'Email or username',
    passwordPlaceholder: 'Password (min. 6 characters)',
    invalidEmail: 'Please enter a valid email address.',
    invalidLogin: 'Invalid email/username or password.',
    nameRequired: 'Please enter your name.',
    dobInvalid: 'Please enter a valid date of birth.',
    passwordTooShort: 'Password must be at least 6 characters.',
    passwordsMismatch: 'Passwords do not match.',
    signupConfirm: 'Account created! Check your email to confirm, then sign in.',
    configMissing: 'Add your Supabase URL & key in supabase-config.js first.',
  },
  fr: {
    titleHome: 'Didaskoo',
    titleFeed: 'Didaskoo — Démos',
    navAbout: 'À propos',
    navDownload: 'Télécharger',
    createAccount: 'Créer un compte',
    signIn: 'Se connecter',
    continueGoogle: 'Continuer avec Google',
    continueApple: 'Continuer avec Apple',
    or: 'ou',
    aboutKicker: 'À propos de Didaskoo',
    aboutTitle: 'Apprenez les métiers de la mode. Maîtrisez chaque geste.',
    aboutText:
      'Didaskoo est la plateforme dédiée aux métiers de la mode, réunissant des démos courtes et pratiques ainsi que des cours complets en modélisme, couture, patronage, broderie, maroquinerie, chapellerie et bien plus encore. Chaque créateur et artisan de la mode peut y partager son métier et transmettre son savoir-faire à une communauté passionnée.',
    downloadKicker: 'Télécharger',
    downloadTitle: 'Emmenez Didaskoo partout.',
    downloadText:
      'Installez Didaskoo sur votre téléphone et découvrez des démos des métiers de la mode, des techniques d’atelier et des cours partout avec vous.',
    iosSub: 'Télécharger dans l’',
    androidSub: 'Disponible sur',
    appComingSoon: 'L’application Didaskoo sera bientôt disponible !',
    copyright: '© 2026 Didaskoo. Tous droits réservés.',
    signOut: 'Déconnexion',
    signOutConfirmTitle: 'Se déconnecter ?',
    signOutConfirmText: 'Êtes-vous sûr de vouloir quitter Didaskoo ?',
    openApp: 'Ouvrir l’app',
    openInAppTitle: 'Ouvrir dans l’app',
    openInAppText:
      'Ouvrez l’application Didaskoo pour aimer, commenter, explorer les cours des métiers de la mode et profiter de toute l’expérience.',
    openInAppCta: 'Ouvrir dans l’app',
    openInAppContinue: 'Continuer à regarder',
    navFeed: 'Fil',
    navProfile: 'Profil',
    navMessages: 'Messages',
    navNotifications: 'Notifications',
    navCourses: 'Cours',
    navSettings: 'Paramètres',
    modifyProfile: 'Modifier le profil',
    saveChanges: 'Enregistrer',
    cancel: 'Annuler',
    profileUpdated: 'Profil mis à jour !',
    profileTabShorts: 'Démos',
    demoSingle: 'démo',
    demoPlural: 'démos',
    postShort: 'Publier une démo',
    addCourse: 'Ajouter un cours',
    postShortComingSoon: 'La publication de démos arrive bientôt !',
    addCourseComingSoon: 'La création de cours des métiers de la mode arrive bientôt !',
    avatarModifyLabel: 'Modifier la photo de profil',
    avatarResize: 'Recadrer',
    avatarTakePhoto: 'Prendre une nouvelle photo',
    avatarFromLibrary: 'Choisir dans la galerie',
    avatarResizeTitle: 'Recadrer la photo',
    avatarResizeHint: 'Glissez pour ajuster et zoomez.',
    avatarNoPhotoYet: 'Ajoutez d’abord une photo pour la recadrer.',
    avatarUpdated: 'Photo de profil mise à jour !',
    avatarUploadFailed: 'Impossible de mettre à jour la photo de profil.',
    profileShortsEmpty: 'Aucune démo publiée pour le moment.',
    profileCoursesEmpty: 'Aucun cours publié pour le moment.',
    profileTabSaved: 'Enregistrés',
    profileSavedEmpty: 'Aucune démo enregistrée pour le moment.',
    comingSoon: 'Bientôt disponible',
    backToFeed: 'Retour aux Démos',
    profileStudents: 'Élèves',
    profileDefaultName: 'Créateur Didaskoo',
    messagesPlaceholder:
      'Échangez bientôt avec d’autres professionnels et passionnés des métiers de la mode pour partager vos techniques et projets dans Didaskoo.',
    notificationsPlaceholder:
      'Vous êtes à jour. Les alertes de nouvelles démos mode, cours et réponses apparaîtront ici.',
    coursesPlaceholder:
      'Vous ne suivez aucun cours des métiers de la mode pour le moment. Les cours que vous suivez apparaîtront ici.',
    searchPlaceholder: 'Rechercher un métier de la mode, cours, créateur...',
    searchTabProfiles: 'Profils',
    searchTabHashtags: 'Métiers',
    searchCoursesEmpty: 'Aucun cours des métiers de la mode trouvé pour le moment.',
    searchProfilesEmpty: 'Aucun créateur ou membre ne correspond à votre recherche.',
    searchProfilesLoading: 'Recherche de profils...',
    searchHashtagsEmpty: 'Aucun métier de la mode ne correspond à votre recherche.',
    searchForQuery: 'Rechercher',
    searchSuggestionsLoading: 'Recherche...',
    subscribe: 'Suivre ce cours',
    subscribed: 'Cours suivi',
    courseBy: 'Par',
    courseAbout: 'À propos de ce cours',
    courseLessons: 'Leçons',
    courseStudentSingle: 'élève',
    courseStudentPlural: 'élèves',
    courseNotFound: 'Cours introuvable.',
    viewCourse: 'Voir le cours',
    commentsTitle: 'Commentaires',
    commentsEmpty: 'Aucun commentaire pour le moment. Partagez une astuce d’atelier ou une question !',
    commentsPlaceholder: 'Ajouter un commentaire...',
    commentsLoading: 'Chargement des commentaires...',
    commentSend: 'Publier',
    seeMore: 'Voir plus',
    descriptionTitle: 'Description',
    clearSearch: 'Effacer la recherche',
    showPassword: 'Afficher le mot de passe',
    hidePassword: 'Masquer le mot de passe',
    pullToRefresh: 'Tirer pour actualiser',
    releaseToRefresh: 'Relâcher pour actualiser',
    refreshing: 'Actualisation...',
    tryToday: 'À essayer à l’atelier',
    save: 'Enregistrer',
    saved: 'Enregistré',
    scrollHint: 'Glisser ↓',
    topHint: 'Haut ↑',
    authTitleSignup: 'Créez votre compte',
    authTitleSignin: 'Bon retour',
    authTitleForgot: 'Réinitialiser le mot de passe',
    authSubtitleForgot: 'Entrez votre e-mail ou nom d’utilisateur pour recevoir un lien de réinitialisation.',
    authTitleReset: 'Nouveau mot de passe',
    authSubtitleReset: 'Choisissez un nouveau mot de passe pour votre compte Didaskoo.',
    forgotPassword: 'Mot de passe oublié ?',
    sendResetLink: 'Envoyer le lien',
    updatePassword: 'Mettre à jour le mot de passe',
    backToSignin: 'Retour à la connexion',
    newPasswordPlaceholder: 'Nouveau mot de passe (6 caractères min.)',
    confirmNewPasswordPlaceholder: 'Confirmer le nouveau mot de passe',
    resetEmailSent: 'Vérifiez votre e-mail pour le lien de réinitialisation.',
    resetAccountNotFound: 'Aucun compte trouvé avec cet e-mail ou nom d’utilisateur.',
    passwordUpdated: 'Mot de passe mis à jour ! Connexion en cours...',
    emailAlreadyRegistered: 'Cette adresse e-mail est déjà utilisée. Essayez de vous connecter.',
    completeProfileTitle: 'Finalisez votre compte',
    back: '← Retour',
    emailLabel: 'E-mail',
    usernameLabel: 'Nom d’utilisateur',
    usernamePlaceholder: 'Choisissez un nom d’utilisateur',
    usernameChecking: 'Vérification en cours...',
    usernameAvailable: 'Nom d’utilisateur disponible',
    usernameTaken: 'Ce nom d’utilisateur est déjà pris',
    usernameInvalid: '3 à 24 caractères : lettres, chiffres, . ou _',
    usernameCheckFailed: 'Impossible de vérifier la disponibilité.',
    nameLabel: 'Nom',
    namePlaceholder: 'Nom complet',
    bioLabel: 'Bio',
    bioPlaceholder: 'Parlez de votre métier de la mode, de votre atelier ou de vos créations...',
    dobLabel: 'Date de naissance',
    passwordLabel: 'Mot de passe',
    confirmPasswordLabel: 'Confirmer le mot de passe',
    confirmPasswordPlaceholder: 'Confirmer le mot de passe',
    authSwitchToSignin: 'Déjà un compte ? Se connecter',
    authSwitchToSignup: 'Nouveau sur Didaskoo ? Créer un compte',
    emailPlaceholder: 'E-mail',
    emailOrUsernamePlaceholder: 'E-mail ou nom d’utilisateur',
    passwordPlaceholder: 'Mot de passe (6 caractères min.)',
    invalidEmail: 'Veuillez entrer une adresse e-mail valide.',
    invalidLogin: 'E-mail/nom d’utilisateur ou mot de passe incorrect.',
    nameRequired: 'Veuillez entrer votre nom.',
    dobInvalid: 'Veuillez entrer une date de naissance valide.',
    passwordTooShort: 'Le mot de passe doit contenir au moins 6 caractères.',
    passwordsMismatch: 'Les mots de passe ne correspondent pas.',
    signupConfirm: 'Compte créé ! Vérifiez votre e-mail pour confirmer, puis connectez-vous.',
    configMissing: 'Ajoutez votre URL et clé Supabase dans supabase-config.js.',
  },
};

const FR_SHORTS_TRANSLATIONS = {
  'samy-deep-focus-short': {
    topic: 'Modélisme · 30s',
    kicker: 'MOULAGE SUR MANNEQUIN',
    title: 'Droit-fillez et repassez votre toile avant de poser la première épingle.',
    lead: 'Une toile mal équilibrée vrille sur le corps : aligner chaîne et trame d’abord garantit un tombé irréprochable.',
    points: [
      'Tirez un fil de trame pour obtenir un bord parfaitement au droit-fil.',
      'Tracez la ligne de milieu devant au crayon avant de poser la toile sur le buste.',
      'Épinglez le long du droit-fil en premier pour que chaque pince tombe sans faux pli.',
    ],
    action: 'Préparez et marquez le droit-fil de votre prochaine toile de coton avant de mouler.',
  },
  'two-minute': {
    topic: 'Haute Couture · 30s',
    kicker: 'FINITION SOIE',
    title: 'Cousez une couture anglaise fine pour enfermer les bords de la soie.',
    lead: 'La mousseline et l’organza s’effilochent vite : une couture anglaise nette cache le bord vif dans un rebord de 4 mm.',
    points: [
      'Piquez d’abord envers contre envers avec une marge fine de 3 mm.',
      'Égalisez les fils qui dépassent, repassez à plat puis repliez endroit contre endroit.',
      'Effectuez la seconde piqûre à 5 mm pour enfermer totalement le bord brut.',
    ],
    action: 'Entraînez-vous sur une chute d’organza de soie avant de monter votre prochaine blouse.',
  },
  sigh: {
    topic: 'Maroquinerie · 25s',
    kicker: 'POINT SELLIER',
    title: 'Adoptez le point sellier à deux aiguilles pour une maroquinerie durable.',
    lead: 'Contrairement à la machine, chaque point sellier est indépendant pour que vos sacs et accessoires durent des décennies.',
    points: [
      'Percez des trous réguliers avec une griffe à frapper bien affûtée.',
      'Passez les deux aiguilles dans chaque trou toujours dans le même ordre.',
      'Tendez les deux fils de lin ciré à force égale pour un point incliné bien net.',
    ],
    action: 'Cousez un porte-cartes en cuir à la main en gardant un rythme régulier à deux aiguilles.',
  },
  feynman: {
    topic: 'Broderie · 35s',
    kicker: 'CROCHET DE LUNÉVILLE',
    title: 'Tendez votre métier comme un tambour avant de poser la moindre perle.',
    lead: 'Un organza détendu fait sauter les points de chaînette : une toile bien tendue laisse glisser le crochet sans accroc.',
    points: [
      'Lacez votre tissu de façon homogène sur le métier en bois jusqu’à obtenir une tension tambour.',
      'Guidez perles et paillettes sous le cadre pendant que le crochet pivote à 180° dessus.',
      'Gardez le poignet souple pour laisser le bec du crochet saisir le fil avec fluidité.',
    ],
    action: 'Resserrez le laçage de votre métier et enchaînez dix points de chaînette réguliers sur organza.',
  },
  ultradian: {
    topic: 'Tailleur · 30s',
    kicker: 'ART TAILLEUR',
    title: 'Repassez chaque couture sur coussin tailleur avant d’assembler la suivante.',
    lead: 'Une belle veste se sculpte autant au fer et au clapper qu’à la machine : le repassage révèle la précision du tombé.',
    points: [
      'Écrasez d’abord la couture fermée pour fondre le fil dans le drap de laine.',
      'Ouvrez les marges des découpes courbes sur un coussin tailleur ou une jeannette.',
      'Appliquez un clapper en bois jusqu’au refroidissement complet pour fixer le pli.',
    ],
    action: 'Repassez chaque couture au fur et à mesure sur votre prochaine pièce et admirez le tombé.',
  },
  'mirror-label': {
    topic: 'Chapellerie · 30s',
    kicker: 'MISE EN FORME',
    title: 'Étuvé à la vapeur, le feutre épouse la forme en bois sans aucun pli.',
    lead: 'Tirer un feutre sec crée des vagues et déchire la matière : la vapeur détend la fibre pour mouler la calotte en douceur.',
    points: [
      'Passez la cloche en feutre à la vapeur des deux côtés jusqu’à ce qu’elle devienne souple.',
      'Étirez fermement du sommet vers le bord en travaillant par côtés opposés.',
      'Serrez la ficelle de blocage dans la gorge de la forme et laissez sécher toute une nuit.',
    ],
    action: 'Mettez en forme une cloche de feutre en répartissant la tension de l’avant vers l’arrière.',
  },
  compound: {
    topic: 'Stylisme · 30s',
    kicker: 'MATIÈRES & TOMBÉ',
    title: 'Testez toujours le tombé du tissu dans le biais avant de figer vos croquis.',
    lead: 'Une silhouette dessinée sur papier ne prend vie que si le poids et la fluidité de l’étoffe répondent au mouvement.',
    points: [
      'Observez un coupon d’un demi-mètre en droit-fil, en trame puis dans le vrai biais à 45°.',
      'Regardez comment la matière plisse, reprend sa forme et capte la lumière en mouvement.',
      'Épinglez chaque échantillon près de votre silhouette sur le plan de collection.',
    ],
    action: 'Comparez trois tissus dans le biais aujourd’hui et notez comment ils transforment un même croquis.',
  },
  'habit-stack': {
    topic: 'Botterie · 25s',
    kicker: 'PARAGE DU CUIR',
    title: 'Parez vos bords de cuir en biseau fin avant de remplier une tige.',
    lead: 'Des coutures épaisses blessent le pied et alourdissent la ligne : un parage net rend les bordures parfaitement planes.',
    points: [
      'Affilez votre couteau à parer sur un cuir avant chaque couture d’assemblage.',
      'Maintenez la lame presque à plat sur le marbre et retirez le cuir d’un geste continu.',
      'Affinez les 6 derniers millimètres à demi-épaisseur pour un rempli invisible.',
    ],
    action: 'Exercez-vous au parage en biseau sur une chute de veau avant de monter votre prochaine tige.',
  },
};

const DEFAULT_VIDEO_BY_ID = {
  'samy-deep-focus-short':
    'https://videos.pexels.com/video-files/5182920/5182920-hd_720_1280_25fps.mp4',
  'two-minute': 'https://videos.pexels.com/video-files/5536129/5536129-hd_720_1280_25fps.mp4',
  sigh: 'https://res.cloudinary.com/demo/video/upload/sea_turtle.mp4',
  feynman: 'https://videos.pexels.com/video-files/6706926/6706926-hd_1920_1080_25fps.mp4',
  ultradian: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  'mirror-label': 'https://res.cloudinary.com/demo/video/upload/dog.mp4',
  compound: 'https://res.cloudinary.com/demo/video/upload/ski_jump.mp4',
  'habit-stack': 'https://res.cloudinary.com/demo/video/upload/samples/dance-2.mp4',
};
const FALLBACK_SHORT_VIDEO_URL = DEFAULT_VIDEO_BY_ID['samy-deep-focus-short'];

const DEFAULT_SHORTS = [
  {
    id: 'two-minute',
    topic: 'Haute Couture · 30s',
    kicker: 'SILK FINISHING',
    title: 'Use a narrow French seam to enclose raw edges on sheer silk.',
    lead: 'Delicate chiffon and organza fray instantly—a clean French seam hides raw threads inside a crisp 4mm ridge.',
    points: [
      'Stitch wrong sides together first with a narrow 3mm seam allowance.',
      'Trim any stray fibers, then press the seam flat and fold right sides together.',
      'Sew the second pass at 5mm so the raw edge disappears completely inside.',
    ],
    action: 'Practice a 4mm French seam on a silk organza swatch before sewing your next blouse.',
    likes: 1420,
    video_url: DEFAULT_VIDEO_BY_ID['two-minute'],
    bg: 'linear-gradient(160deg, #2E1A24 0%, #7A3B52 52%, #C46A84 100%)',
  },
  {
    id: 'sigh',
    topic: 'Leather Goods · 25s',
    kicker: 'SADDLE STITCHING',
    title: 'Use the two-needle saddle stitch for luxury bags that never unravel.',
    lead: 'Unlike machine lockstitches, every hand saddle stitch locks independently so fine leather pieces last decades.',
    points: [
      'Punch evenly spaced holes with a sharp pricking iron before threading.',
      'Pass both harness needles through each hole in the exact same order every stitch.',
      'Pull both waxed linen threads at matching tension for clean slanted stitches.',
    ],
    action: 'Stitch a small leather card holder by hand using a consistent two-needle rhythm.',
    likes: 2310,
    video_url: DEFAULT_VIDEO_BY_ID.sigh,
    bg: 'linear-gradient(160deg, #2B1810 0%, #5C331E 52%, #9E5A32 100%)',
  },
  {
    id: 'feynman',
    topic: 'Embroidery · 35s',
    kicker: 'LUNÉVILLE HOOK',
    title: 'Keep drum-tight tension on your slate frame before locking a bead.',
    lead: 'Loose silk organza causes skipped chain stitches—taut fabric lets the Lunéville hook glide effortlessly.',
    points: [
      'Lace your fabric evenly onto the wooden slate frame until it sounds like a drum.',
      'Guide sequins from underneath with one hand while rotating the hook 180° above.',
      'Keep your wrist relaxed and let the hook’s barb catch the thread smoothly.',
    ],
    action: 'Re-tighten your embroidery frame lacing and test ten even chain stitches on organza.',
    likes: 1890,
    video_url: DEFAULT_VIDEO_BY_ID.feynman,
    bg: 'linear-gradient(160deg, #2B1124 0%, #7B2654 50%, #C95B82 100%)',
  },
  {
    id: 'ultradian',
    topic: 'Tailoring · 30s',
    kicker: 'BESPOKE PRESSING',
    title: 'Press every tailored seam over a ham before sewing the next panel.',
    lead: 'A sculpted jacket is shaped as much with steam and a clapper as with needle and thread.',
    points: [
      'Press the seam closed first to settle the stitches deep into the wool.',
      'Shape curved princess seams and lapels over a firm tailor’s ham.',
      'Trap the steam with a wooden clapper until cool so the crisp line locks in.',
    ],
    action: 'Press and clap each seam immediately on your next jacket panel and feel the structure.',
    likes: 1640,
    video_url: DEFAULT_VIDEO_BY_ID.ultradian,
    bg: 'linear-gradient(160deg, #1B2338 0%, #35496E 52%, #6B5B8E 100%)',
  },
  {
    id: 'mirror-label',
    topic: 'Millinery · 30s',
    kicker: 'HAT BLOCKING',
    title: 'Steam wool felt until supple before pulling it over the hat block.',
    lead: 'Forcing dry felt leaves ripples and tears—patient steam relaxes the fibers so the crown molds seamlessly.',
    points: [
      'Steam the felt hood evenly from both sides until warm and pliable.',
      'Pull down firmly from crown center to brim, working opposite sides in pairs.',
      'Tie a blocking cord tight around the base groove and let it dry overnight.',
    ],
    action: 'Steam and block a felt cloche hood, smoothing tension evenly from front to back.',
    likes: 2150,
    video_url: DEFAULT_VIDEO_BY_ID['mirror-label'],
    bg: 'linear-gradient(160deg, #182236 0%, #354F6B 52%, #6D839C 100%)',
  },
  {
    id: 'compound',
    topic: 'Fashion Design · 30s',
    kicker: 'TEXTILE & DRAPE',
    title: 'Test fabric drape on the bias before finalizing your collection sketch.',
    lead: 'A silhouette drawn on paper only lives when the fabric’s weight and fall match the movement you imagined.',
    points: [
      'Hold a half-meter swatch on straight grain, crosswise grain, and true 45° bias.',
      'Observe how the fabric folds, recovers, and catches light in motion.',
      'Pin swatches directly beside each look on your collection board before cutting.',
    ],
    action: 'Compare three fabrics on the bias today and note how each transforms the same sketch.',
    likes: 2840,
    video_url: DEFAULT_VIDEO_BY_ID.compound,
    bg: 'linear-gradient(160deg, #1E2622 0%, #3B524A 52%, #6B8074 100%)',
  },
  {
    id: 'habit-stack',
    topic: 'Shoemaking · 25s',
    kicker: 'LEATHER SKIVING',
    title: 'Skive leather edges to a feathered taper before folding shoe uppers.',
    lead: 'Bulky seams rub the foot and ruin sleek lines—a clean skive makes folded edges sit razor-flat.',
    points: [
      'Keep your paring knife razor-sharp on a leather strop before every seam.',
      'Hold the blade nearly flat against the marble slab and shave in one fluid pull.',
      'Feather the outer 6mm down to half thickness so folded seams vanish cleanly.',
    ],
    action: 'Practice feather-skiving a calfskin scrap on a marble stone before closing your next upper.',
    likes: 1730,
    video_url: DEFAULT_VIDEO_BY_ID['habit-stack'],
    bg: 'linear-gradient(160deg, #241A12 0%, #523A24 52%, #8C633B 100%)',
  },
];

function detectInitialLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') return saved;
  } catch {
    // ignore storage access issues
  }
  const browserLangs =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language || 'en'];
  const first = String(browserLangs[0] || 'en').toLowerCase();
  return first.startsWith('fr') ? 'fr' : 'en';
}

let currentLang = detectInitialLang();

// Supabase initialization (safe fallback if config placeholders are still in place)
const sbCfg = window.DIDASKOO_SUPABASE || {};
const isSupabaseConfigured =
  Boolean(window.supabase && sbCfg.url && sbCfg.anonKey) &&
  !sbCfg.url.includes('YOUR_PROJECT_REF') &&
  !sbCfg.anonKey.includes('YOUR_SUPABASE_');

const sb = isSupabaseConfigured
  ? window.supabase.createClient(sbCfg.url, sbCfg.anonKey)
  : null;

const landingView = document.getElementById('landing-view');
const feedView = document.getElementById('feed-view');
const signupView = document.getElementById('signup-view');
const feedEl = document.getElementById('feed');
const feedTopbar = document.getElementById('feed-topbar');
const feedSearchInput = document.getElementById('feed-search-input');
const feedSearchClear = document.getElementById('feed-search-clear');
const feedSearchClose = document.getElementById('feed-search-close');
const mobileSearchOpenBtn = document.getElementById('mobile-search-open');
const feedRefreshIndicator = document.getElementById('feed-refresh-indicator');
const feedRefreshLabel = document.getElementById('feed-refresh-label');
const feedMenuToggle = document.getElementById('feed-menu-toggle');
const appSidebar = document.getElementById('app-sidebar');
const sidebarBackdrop = document.getElementById('sidebar-backdrop');
const sidebarCloseBtn = document.getElementById('sidebar-close');
const profilePanel = document.getElementById('profile-panel');
const editProfilePanel = document.getElementById('edit-profile-panel');
const searchPanel = document.getElementById('search-panel');
const searchTabsEl = document.getElementById('search-tabs');
const searchResultsEl = document.getElementById('search-results');
const searchSuggestionsBackdrop = document.getElementById('search-suggestions-backdrop');
const searchSuggestionsTray = document.getElementById('search-suggestions-tray');
const searchSuggestionsListEl = document.getElementById('search-suggestions-list');
const searchSuggestionsFooterEl = document.getElementById('search-suggestions-footer');
const feedHashtagFilterEl = document.getElementById('feed-hashtag-filter');
const messagesPanel = document.getElementById('messages-panel');
const notificationsPanel = document.getElementById('notifications-panel');
const coursesPanel = document.getElementById('courses-panel');
const coursesPageWrapEl = document.getElementById('courses-page-wrap');
const subscribedCoursesListEl = document.getElementById('subscribed-courses-list');
const coursesEmptyCardEl = document.getElementById('courses-empty-card');
const savedPanel = document.getElementById('saved-panel');
const savedPageWrapEl = document.getElementById('saved-page-wrap');
const savedShortsListEl = document.getElementById('saved-shorts-list');
const savedEmptyCardEl = document.getElementById('saved-empty-card');
const courseDetailPanel = document.getElementById('course-detail-panel');
const courseDetailBackBtn = document.getElementById('course-detail-back');
const courseDetailBodyEl = document.getElementById('course-detail-body');
const settingsPanel = document.getElementById('settings-panel');
const profileViewBackWrap = document.getElementById('profile-view-back-wrap');
const profileViewBackBtn = document.getElementById('profile-view-back');
const profileShortsCreateWrap = document.getElementById('profile-shorts-create-wrap');
const profileCoursesCreateWrap = document.getElementById('profile-courses-create-wrap');
const profileNameEl = document.getElementById('profile-name');
const profileUsernameEl = document.getElementById('profile-username');
const profileBioEl = document.getElementById('profile-bio');
const profileStudentsCountEl = document.getElementById('profile-students-count');
const profileShortsCountEl = document.getElementById('profile-shorts-count');
const profileCoursesCountEl = document.getElementById('profile-courses-count');
const profileEditBtn = document.getElementById('profile-edit-btn');
const profileEditBackBtn = document.getElementById('profile-edit-back');
const profileEditForm = document.getElementById('profile-edit-form');
const editProfileUsernameInput = document.getElementById('edit-profile-username');
const editProfileNameInput = document.getElementById('edit-profile-name');
const editProfileBioInput = document.getElementById('edit-profile-bio');
const editProfileDobInput = document.getElementById('edit-profile-dob');
const profileEditMessage = document.getElementById('profile-edit-message');
const profileEditCancelBtn = document.getElementById('profile-edit-cancel');
const profileEditSaveBtn = document.getElementById('profile-edit-save');
const profileShortsSection = document.getElementById('profile-shorts-section');
const profileCoursesSection = document.getElementById('profile-courses-section');
const profileShortsList = document.getElementById('profile-shorts-list');
const profileCoursesList = document.getElementById('profile-courses-list');
const profileAvatarEditBtn = document.getElementById('profile-avatar-edit-btn');
const avatarMenu = document.getElementById('avatar-menu');
const avatarCameraInput = document.getElementById('avatar-camera-input');
const avatarLibraryInput = document.getElementById('avatar-library-input');
const profileAvatarStatus = document.getElementById('profile-avatar-status');
const avatarResizeModal = document.getElementById('avatar-resize-modal');
const avatarCropStage = document.getElementById('avatar-crop-stage');
const avatarCropImg = document.getElementById('avatar-crop-img');
const avatarZoomSlider = document.getElementById('avatar-zoom-slider');
const avatarCropMessage = document.getElementById('avatar-crop-message');
const avatarCropCloseBtn = document.getElementById('avatar-crop-close');
const avatarCropCancelBtn = document.getElementById('avatar-crop-cancel');
const avatarCropSaveBtn = document.getElementById('avatar-crop-save');
const signoutBtn = document.getElementById('signout-btn');
const mobileSignoutBtn = document.getElementById('mobile-signout-btn');
const openAppBtn = document.getElementById('open-app-btn');
const downloadFeedback = document.getElementById('download-feedback');
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

const APP_REDIRECT_CONFIG = {
  deepLink: 'didaskoo://feed',
  iosStoreUrl: '',
  androidStoreUrl: '',
};

const authModal = document.getElementById('auth-modal');
const authTitle = document.getElementById('auth-title');
const authSubtitle = document.getElementById('auth-subtitle');
const authOauth = document.getElementById('auth-oauth');
const authDivider = document.getElementById('auth-divider');
const authForm = document.getElementById('auth-form');
const authEmail = document.getElementById('auth-email');
const authPasswordWrap = document.getElementById('auth-password-wrap');
const authPassword = document.getElementById('auth-password');
const authConfirmPasswordWrap = document.getElementById('auth-confirm-password-wrap');
const authConfirmPassword = document.getElementById('auth-confirm-password');
const authForgot = document.getElementById('auth-forgot');
const authMessage = document.getElementById('auth-message');
const authSubmit = document.getElementById('auth-submit');
const authSwitch = document.getElementById('auth-switch');

const signupDetailsForm = document.getElementById('signup-details-form');
const signupEmailInput = document.getElementById('signup-email');
const signupUsernameInput = document.getElementById('signup-username');
const signupUsernameStatus = document.getElementById('signup-username-status');
const signupNameInput = document.getElementById('signup-name');
const signupDobInput = document.getElementById('signup-dob');
const signupPasswordInput = document.getElementById('signup-password');
const signupConfirmPasswordInput = document.getElementById('signup-confirm-password');
const signupPasswordStatus = document.getElementById('signup-password-status');
const signupMessage = document.getElementById('signup-message');
const signupSubmitBtn = document.getElementById('signup-submit');
const signupGotoSigninBtn = document.getElementById('signup-goto-signin');

const commentsModal = document.getElementById('comments-modal');
const commentsModalTitle = document.getElementById('comments-modal-title');
const commentsListEl = document.getElementById('comments-list');
const commentsForm = document.getElementById('comments-form');
const commentsInput = document.getElementById('comments-input');
const commentsSubmitBtn = document.getElementById('comments-submit');
const descriptionModal = document.getElementById('description-modal');
const descriptionModalTitle = document.getElementById('description-modal-title');
const descriptionBodyEl = document.getElementById('description-body');
const openInAppModal = document.getElementById('open-in-app-modal');
const openInAppCtaBtn = document.getElementById('open-in-app-cta');
const signoutConfirmModal = document.getElementById('signout-confirm-modal');
const signoutConfirmYesBtn = document.getElementById('signout-confirm-yes');

function isMobileWebsite() {
  return window.matchMedia('(max-width: 640px)').matches;
}

function openOpenInAppModal() {
  if (!openInAppModal) return;
  openInAppModal.hidden = false;
  document.body.classList.add('open-in-app-active');
}

function closeOpenInAppModal() {
  if (!openInAppModal) return;
  openInAppModal.hidden = true;
  document.body.classList.remove('open-in-app-active');
}

function openSignOutConfirmModal() {
  if (!signoutConfirmModal) {
    performSignOut();
    return;
  }
  closeAppSidebar();
  signoutConfirmModal.hidden = false;
  document.body.classList.add('signout-modal-active');
}

function closeSignOutConfirmModal() {
  if (!signoutConfirmModal) return;
  signoutConfirmModal.hidden = true;
  document.body.classList.remove('signout-modal-active');
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_REGEX = /^[a-zA-Z0-9._]{3,24}$/;

let shorts = DEFAULT_SHORTS.slice();
let currentUser = null;
let authMode = 'signup';
let pendingSignupEmail = '';
let usernameCheckState = 'idle';
let usernameCheckTimer = null;
let usernameCheckToken = 0;
let likedIds = new Set();
let initialLikedIds = new Set();
let savedIds = new Set();
let activeCommentsReelId = null;
let activeDescriptionReelId = null;
let commentsItems = [];
let commentsLoading = false;
let commentsSending = false;
let isRefreshingFeed = false;
let lastFeedRefreshAt = 0;
let isPasswordRecoveryMode = false;
let lastRenderedFeedHtml = '';
let activeFeedTab = 'feed';
let lastNonSearchTab = 'feed';
let activeSearchTab = 'courses';
let activeProfileSection = 'shorts';
let currentProfile = null;
let ownStudentsCount = 0;
let viewedProfile = null;
let activeCourseId = null;
let navHistory = [];
let courseSubscribeBusy = false;
let profileOwnShorts = [];
let profileOwnCourses = [];
let searchQuery = '';
let searchSubmitted = false;
let searchSuggestionsOpen = false;
let activeHashtagFilters = [];
let searchProfilesCache = [];
let searchProfilesLastQuery = '';
let searchProfilesLoading = false;
let searchProfilesTimer = null;
let searchProfilesToken = 0;
let coursesCatalog = [];

const todayIsoMax = new Date().toISOString().split('T')[0];
if (signupDobInput) {
  signupDobInput.max = todayIsoMax;
}
if (editProfileDobInput) {
  editProfileDobInput.max = todayIsoMax;
}

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
}

const LANG_META = {
  en: {
    flag: `<svg class="flag-icon" viewBox="0 0 60 40" aria-hidden="true">
      <rect width="60" height="40" fill="#012169" />
      <path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" stroke-width="8" />
      <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" stroke-width="4" />
      <path d="M30,0 V40 M0,20 H60" stroke="#FFFFFF" stroke-width="13" />
      <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" stroke-width="7.5" />
    </svg>`,
    code: 'EN',
  },
  fr: {
    flag: `<svg class="flag-icon" viewBox="0 0 3 2" aria-hidden="true">
      <rect width="1" height="2" x="0" fill="#002654" />
      <rect width="1" height="2" x="1" fill="#FFFFFF" />
      <rect width="1" height="2" x="2" fill="#CE1126" />
    </svg>`,
    code: 'FR',
  },
};

function closeLangMenus() {
  document.querySelectorAll('[data-lang-dropdown]').forEach((dd) => {
    dd.classList.remove('open');
    const trigger = dd.querySelector('[data-lang-trigger]');
    const menu = dd.querySelector('.lang-menu');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    if (menu) menu.hidden = true;
  });
}

function applyLanguage(lang, persist = false) {
  currentLang = lang === 'fr' ? 'fr' : 'en';
  if (persist) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch {
      // ignore storage issues
    }
  }

  document.documentElement.lang = currentLang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (I18N[currentLang][key]) {
      el.textContent = I18N[currentLang][key];
    }
  });

  const meta = LANG_META[currentLang];
  document.querySelectorAll('[data-lang-flag]').forEach((el) => {
    el.innerHTML = meta.flag;
  });
  document.querySelectorAll('[data-lang-code]').forEach((el) => {
    el.textContent = meta.code;
  });

  document.querySelectorAll('[data-lang-select]').forEach((btn) => {
    const active = btn.dataset.langSelect === currentLang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  authEmail.placeholder = t('emailPlaceholder');
  authPassword.placeholder = t('passwordPlaceholder');
  if (signupUsernameInput) signupUsernameInput.placeholder = t('usernamePlaceholder');
  if (signupNameInput) signupNameInput.placeholder = t('namePlaceholder');
  if (signupPasswordInput) signupPasswordInput.placeholder = t('passwordPlaceholder');
  if (signupConfirmPasswordInput) {
    signupConfirmPasswordInput.placeholder = t('confirmPasswordPlaceholder');
  }
  if (signoutBtn) {
    signoutBtn.setAttribute('aria-label', t('signOut'));
    signoutBtn.title = t('signOut');
  }
  if (mobileSignoutBtn) {
    mobileSignoutBtn.setAttribute('aria-label', t('signOut'));
    mobileSignoutBtn.title = t('signOut');
  }
  document.querySelectorAll('[data-feed-tab]').forEach((btn) => {
    const tab = btn.dataset.feedTab;
    const key =
      tab === 'feed'
        ? 'navFeed'
        : tab === 'profile'
          ? 'navProfile'
          : tab === 'messages'
            ? 'navMessages'
            : tab === 'notifications'
              ? 'navNotifications'
              : tab === 'settings'
                ? 'navSettings'
                : tab === 'saved'
                  ? 'profileTabSaved'
                  : 'navCourses';
    const label = t(key);
    btn.setAttribute('aria-label', label);
    btn.title = label;
  });
  if (feedSearchInput) {
    feedSearchInput.placeholder = t('searchPlaceholder');
    feedSearchInput.setAttribute('aria-label', t('searchPlaceholder'));
  }
  if (commentsInput) {
    commentsInput.placeholder = t('commentsPlaceholder');
  }
  if (editProfileBioInput) {
    editProfileBioInput.placeholder = t('bioPlaceholder');
  }
  if (mobileSearchOpenBtn) {
    mobileSearchOpenBtn.setAttribute('aria-label', t('searchPlaceholder'));
    mobileSearchOpenBtn.title = t('searchPlaceholder');
  }
  if (profileAvatarEditBtn) {
    profileAvatarEditBtn.setAttribute('aria-label', t('avatarModifyLabel'));
    profileAvatarEditBtn.title = t('avatarModifyLabel');
  }
  renderUserProfile();
  if (activeFeedTab === 'search') {
    renderSearchResults();
  }
  updatePasswordToggleLabels();
  renderUsernameStatus();
  updatePasswordMismatchUI();
  setAuthModalMode(authMode);
  document.title = feedView.hidden ? t('titleHome') : t('titleFeed');
  renderFeed();
}

function closeMobileMenu() {
  if (!mobileMenu || !menuToggle) return;
  mobileMenu.hidden = true;
  menuToggle.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = mobileMenu.hidden;
    mobileMenu.hidden = !isOpen;
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (e) => {
    if (!mobileMenu.hidden && !e.target.closest('.banner')) {
      closeMobileMenu();
    }
  });
}

document.querySelectorAll('[data-lang-trigger]').forEach((trigger) => {
  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const dd = trigger.closest('[data-lang-dropdown]');
    const menu = dd.querySelector('.lang-menu');
    const willOpen = menu.hidden;
    closeLangMenus();
    closeMobileMenu();
    if (willOpen) {
      dd.classList.add('open');
      menu.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
});

document.querySelectorAll('[data-lang-select]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    applyLanguage(btn.dataset.langSelect, true);
    closeLangMenus();
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-lang-dropdown]')) {
    closeLangMenus();
  }
});

function getCleanPath(view) {
  return view === 'feed' ? '/feed' : '/';
}

function getViewFromPath() {
  const path = window.location.pathname.replace(/index\.html$/i, '').replace(/\/+$/, '');
  return path.endsWith('/feed') ? 'feed' : 'landing';
}

function updateUrl(view, push) {
  if (window.location.protocol === 'file:') return;
  const target = getCleanPath(view);
  if (push) {
    if (window.location.pathname !== target || window.location.hash || window.location.search) {
      history.pushState({ view }, '', target);
    }
  } else {
    if (window.location.pathname !== target || window.location.hash || window.location.search) {
      history.replaceState({ view }, '', target);
    }
  }
}

function showView(view, push = true) {
  if (document.activeElement && typeof document.activeElement.blur === 'function') {
    document.activeElement.blur();
  }
  const isFeed = view === 'feed';
  const isSignup = view === 'signup';
  landingView.hidden = isFeed || isSignup;
  feedView.hidden = !isFeed;
  if (signupView) signupView.hidden = !isSignup;
  document.documentElement.classList.toggle('feed-page', isFeed);
  document.body.className = isFeed ? 'feed-page' : 'landing-page';
  document.title = isFeed ? t('titleFeed') : t('titleHome');

  if (isFeed) {
    setActiveFeedTab(activeFeedTab);
    feedEl.scrollTop = 0;
  } else {
    closeAppSidebar();
    syncFeedVideoPlayback();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  updateUrl(isFeed ? 'feed' : 'landing', push);
}

function formatLikes(n) {
  return n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K` : String(n);
}

function getLocalizedShort(item) {
  if (currentLang === 'fr' && FR_SHORTS_TRANSLATIONS[item.id]) {
    return { ...item, ...FR_SHORTS_TRANSLATIONS[item.id] };
  }
  return item;
}

function getShortHashtag(item) {
  const label = String(item.topic || '')
    .split('·')[0]
    .trim();
  return label;
}

function updateFeedHashtagFilterUI() {
  const visible = activeFeedTab === 'feed' && activeHashtagFilters.length > 0;
  if (feedHashtagFilterEl) {
    feedHashtagFilterEl.hidden = !visible;
    feedHashtagFilterEl.innerHTML = visible
      ? activeHashtagFilters
          .map(
            (tag) => `
              <div class="feed-hashtag-chip">
                <span class="feed-hashtag-filter-label">${escapeHtml(tag)}</span>
                <button
                  type="button"
                  class="feed-hashtag-filter-clear"
                  data-remove-hashtag="${escapeHtml(tag)}"
                  aria-label="Remove ${escapeHtml(tag)}"
                >
                  ×
                </button>
              </div>
            `
          )
          .join('')
      : '';
  }
  if (feedEl) {
    feedEl.classList.toggle('has-hashtag-filter', visible);
  }
}

function applyHashtagFilter(tag) {
  const cleanTag = String(tag || '').trim().replace(/^#+/, '');
  if (!cleanTag) return;
  const alreadyAdded = activeHashtagFilters.some(
    (existing) => existing.toLowerCase() === cleanTag.toLowerCase()
  );
  if (!alreadyAdded) {
    activeHashtagFilters = [...activeHashtagFilters, cleanTag];
  }
  closeSearchSuggestionsTray();
  if (feedTopbar) feedTopbar.classList.remove('search-open');
  if (feedSearchInput && document.activeElement === feedSearchInput) {
    feedSearchInput.blur();
  }
  searchQuery = '';
  searchSubmitted = false;
  clearTimeout(searchProfilesTimer);
  searchProfilesToken++;
  searchProfilesCache = [];
  searchProfilesLastQuery = '';
  searchProfilesLoading = false;
  if (feedSearchInput) feedSearchInput.value = '';
  if (feedSearchClear) feedSearchClear.hidden = true;
  setActiveFeedTab('feed');
  lastRenderedFeedHtml = '';
  renderFeed();
  if (feedEl) feedEl.scrollTop = 0;
  updateFeedHashtagFilterUI();
}

function removeHashtagFilter(tag) {
  const target = String(tag || '').toLowerCase();
  const next = activeHashtagFilters.filter((t) => t.toLowerCase() !== target);
  if (next.length === activeHashtagFilters.length) return;
  activeHashtagFilters = next;
  updateFeedHashtagFilterUI();
  lastRenderedFeedHtml = '';
  renderFeed();
  if (feedEl) feedEl.scrollTop = 0;
}

function clearHashtagFilter() {
  if (activeHashtagFilters.length === 0) return;
  activeHashtagFilters = [];
  updateFeedHashtagFilterUI();
  lastRenderedFeedHtml = '';
  renderFeed();
  if (feedEl) feedEl.scrollTop = 0;
}

function renderHeartIconSvg(filled) {
  return `
    <svg viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" aria-hidden="true">
      <path
        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `;
}

function renderBookmarkIconSvg(filled) {
  return `
    <svg viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" aria-hidden="true">
      <path
        d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `;
}

let videosMuted = true;
let feedVideoObserver = null;

function renderMuteIconSvg(muted) {
  if (muted) {
    return `
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <line x1="23" y1="9" x2="17" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        <line x1="17" y1="9" x2="23" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `;
}

function syncFeedVideoPlayback() {
  if (feedVideoObserver) {
    feedVideoObserver.disconnect();
    feedVideoObserver = null;
  }
  if (!feedEl) return;
  const videos = feedEl.querySelectorAll('.reel-video');
  if (!videos.length) return;

  if (feedView.hidden || activeFeedTab !== 'feed') {
    videos.forEach((v) => {
      v.pause();
    });
    return;
  }

  videos.forEach((v) => {
    v.muted = videosMuted;
  });

  if (typeof IntersectionObserver !== 'undefined') {
    feedVideoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const card = entry.target.querySelector('.reel-card');
          const video = entry.target.querySelector('.reel-video');
          if (!video) return;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
            video.muted = videosMuted;
            if (video.dataset.userPaused !== '1') {
              video.play().catch(() => {});
              if (card) card.classList.remove('is-paused');
            }
          } else {
            video.pause();
            video.dataset.userPaused = '0';
            if (card) card.classList.remove('is-paused');
          }
        });
      },
      { root: feedEl, threshold: [0.2, 0.55] }
    );

    feedEl.querySelectorAll('.reel-slide').forEach((slide) => {
      feedVideoObserver.observe(slide);
    });
  } else {
    videos[0].play().catch(() => {});
  }
}

function renderFeed() {
  const allItems = shorts.map((rawItem) => getLocalizedShort(rawItem));
  const visibleItems =
    activeHashtagFilters.length > 0
      ? allItems.filter((item) => {
          const itemTag = getShortHashtag(item).toLowerCase();
          return activeHashtagFilters.some((tag) => tag.toLowerCase() === itemTag);
        })
      : allItems;

  const html = visibleItems
    .map((item, idx) => {
      const isLiked = likedIds.has(item.id);
      const wasInit = initialLikedIds.has(item.id);
      const count = Math.max(0, (item.likes || 0) + (isLiked ? 1 : 0) - (wasInit ? 1 : 0));
      const commentCount = Math.max(0, item.comments || 0);
      const shareCount = Math.max(0, item.shares || 0);
      const isSaved = savedIds.has(item.id);

      const authorName =
        item.author_full_name || item.author_username || 'Didaskoo';
      const authorHandle = item.author_username
        ? `@${item.author_username}`
        : item.author_id
          ? ''
          : '@didaskoo';
      const authorInitials = computeInitials(
        item.author_full_name || authorName,
        item.author_username || '',
        ''
      );
      const authorAvatarHtml = item.author_avatar_url
        ? `<img src="${escapeHtml(item.author_avatar_url)}" alt="" />`
        : escapeHtml(authorInitials);
      const authorChipHtml = item.author_id
        ? `
          <button
            type="button"
            class="reel-author-btn"
            data-open-short-author="${escapeHtml(item.author_id)}"
            data-short-id="${escapeHtml(item.id)}"
          >
            <span class="reel-author-avatar">${authorAvatarHtml}</span>
            <span class="reel-author-name">${escapeHtml(authorName)}</span>
            ${authorHandle ? `<span class="reel-author-handle">${escapeHtml(authorHandle)}</span>` : ''}
          </button>
        `
        : `
          <div class="reel-author-chip">
            <span class="reel-author-avatar">${authorAvatarHtml}</span>
            <span class="reel-author-name">${escapeHtml(authorName)}</span>
            ${authorHandle ? `<span class="reel-author-handle">${escapeHtml(authorHandle)}</span>` : ''}
          </div>
        `;
      const viewCourseHtml = item.course_id
        ? `
          <button
            type="button"
            class="reel-course-btn"
            data-open-short-course="${escapeHtml(item.course_id)}"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>${escapeHtml(t('viewCourse'))}</span>
          </button>
        `
        : '';

      const shortHashtag = getShortHashtag(item);
      const hashtagsRowHtml = shortHashtag
        ? `
          <div class="reel-hashtags-row">
            <button
              type="button"
              class="reel-hashtag-pill"
              data-open-short-hashtag="${escapeHtml(shortHashtag)}"
            >
              ${escapeHtml(shortHashtag)}
            </button>
          </div>
        `
        : '';

      const videoUrl =
        item.video_url || DEFAULT_VIDEO_BY_ID[item.id] || FALLBACK_SHORT_VIDEO_URL;

      return `
        <section class="reel-slide" data-index="${idx}">
          <article class="reel-card" style="background: ${item.bg};" data-id="${item.id}">
            <video
              class="reel-video"
              src="${escapeHtml(videoUrl)}"
              autoplay
              ${videosMuted ? 'muted' : ''}
              loop
              playsinline
              webkit-playsinline
              preload="metadata"
            ></video>

            <span class="reel-paused-indicator" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <polygon points="6,4 20,12 6,20" />
              </svg>
            </span>

            <div class="reel-header">
              <div class="reel-top">
                ${authorChipHtml}
                <div class="reel-top-right">
                  <button
                    type="button"
                    class="reel-mute-btn"
                    aria-label="${videosMuted ? 'Unmute video' : 'Mute video'}"
                    title="${videosMuted ? 'Unmute' : 'Mute'}"
                  >
                    ${renderMuteIconSvg(videosMuted)}
                  </button>
                  <span class="slide-index">${idx + 1} / ${visibleItems.length}</span>
                </div>
              </div>
              ${hashtagsRowHtml}
            </div>

            <div class="reel-middle">
              <div class="reel-body">
                <div class="reel-desc-overlay">
                  <p class="reel-desc-text" data-open-desc="${escapeHtml(item.id)}">${escapeHtml(item.title)} ${escapeHtml(item.lead)}</p>
                  <button
                    type="button"
                    class="reel-see-more-btn"
                    data-open-desc="${escapeHtml(item.id)}"
                  >
                    ${escapeHtml(t('seeMore'))}
                  </button>
                </div>
              </div>

              <div class="reel-side-rail">
                <div class="rail-item">
                  <button
                    type="button"
                    class="rail-btn like-btn ${isLiked ? 'liked' : ''}"
                    data-id="${item.id}"
                    aria-label="Like"
                  >
                    ${renderHeartIconSvg(isLiked)}
                  </button>
                  <span class="rail-count like-count" data-like-count="${item.id}">${formatLikes(count)}</span>
                </div>

                <div class="rail-item">
                  <button
                    type="button"
                    class="rail-btn comment-btn"
                    data-id="${item.id}"
                    aria-label="${escapeHtml(t('commentsTitle'))}"
                  >
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </button>
                  <span class="rail-count comment-count" data-comment-count="${item.id}">${formatLikes(commentCount)}</span>
                </div>

                <div class="rail-item">
                  <button
                    type="button"
                    class="rail-btn share-btn"
                    data-id="${item.id}"
                    aria-label="Share"
                  >
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                      <polyline points="16 6 12 2 8 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                      <line x1="12" y1="2" x2="12" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                    </svg>
                  </button>
                  <span class="rail-count share-count" data-share-count="${item.id}">${formatLikes(shareCount)}</span>
                </div>

                <div class="rail-item">
                  <button
                    type="button"
                    class="rail-btn save-btn ${isSaved ? 'saved' : ''}"
                    data-id="${item.id}"
                    aria-label="${isSaved ? t('saved') : t('save')}"
                  >
                    ${renderBookmarkIconSvg(isSaved)}
                  </button>
                </div>
              </div>
            </div>

            ${viewCourseHtml}
          </article>
        </section>
      `;
    })
    .join('');

  if (html === lastRenderedFeedHtml && feedEl.children.length > 0) {
    return;
  }

  closeCommentsModal(true);
  closeDescriptionModal(true);
  const prevScrollTop = Math.max(0, feedEl.scrollTop);
  feedEl.style.scrollSnapType = 'none';
  feedEl.innerHTML = html;
  lastRenderedFeedHtml = html;
  feedEl.scrollTop = prevScrollTop;
  requestAnimationFrame(() => {
    feedEl.style.scrollSnapType = '';
    syncFeedVideoPlayback();
  });
}

async function loadShortsFromSupabase(shouldRender = true) {
  if (!sb) return;
  try {
    let rows = null;
    if (currentUser) {
      const rpcRes = await sb.rpc('list_reels_with_video');
      if (!rpcRes.error && Array.isArray(rpcRes.data) && rpcRes.data.length > 0) {
        rows = rpcRes.data;
      }
    }
    if (!rows) {
      const { data, error } = await sb
        .from('reels')
        .select('id, topic, kicker, title, lead, points, action, likes_count, comments_count, shares_count, gradient, video_url, author_id, course_id')
        .order('sort_order', { ascending: true });
      if (!error && Array.isArray(data) && data.length > 0) {
        rows = data;
      }
    }

    if (rows && rows.length > 0) {
      shorts = rows.map((row) => {
        const grad =
          Array.isArray(row.gradient) && row.gradient.length >= 3
            ? `linear-gradient(160deg, ${row.gradient[0]} 0%, ${row.gradient[1]} 52%, ${row.gradient[2]} 100%)`
            : 'linear-gradient(160deg, #0E1842 0%, #24267A 52%, #5A1E7E 100%)';
        return {
          id: row.id,
          topic: row.topic,
          kicker: row.kicker,
          title: row.title,
          lead: row.lead,
          points: Array.isArray(row.points) ? row.points : [],
          action: row.action,
          likes: typeof row.likes_count === 'number' ? row.likes_count : 0,
          comments: typeof row.comments_count === 'number' ? row.comments_count : 0,
          shares: typeof row.shares_count === 'number' ? row.shares_count : 0,
          video_url: row.video_url || DEFAULT_VIDEO_BY_ID[row.id] || FALLBACK_SHORT_VIDEO_URL,
          bg: grad,
          author_id: row.author_id || null,
          author_username: row.author_username || null,
          author_full_name: row.author_full_name || null,
          author_avatar_url: row.author_avatar_url || null,
          course_id: row.course_id || null,
          course_title: row.course_title || null,
        };
      });
      updateProfileStatsUI();
      if (shouldRender) renderFeed();
    }
  } catch {
    // keep existing shorts on transient network error
  }
}

async function loadUserInteractions(userId, shouldRender = true) {
  if (!sb || !userId) {
    likedIds = new Set();
    initialLikedIds = new Set();
    savedIds = new Set();
    if (shouldRender) renderFeed();
    return;
  }

  try {
    const [likesRes, savesRes] = await Promise.all([
      sb.from('reel_likes').select('reel_id').eq('user_id', userId),
      sb.from('reel_saves').select('reel_id').eq('user_id', userId),
    ]);

    likedIds = new Set((likesRes.data || []).map((r) => r.reel_id));
    initialLikedIds = new Set(likedIds);
    savedIds = new Set((savesRes.data || []).map((r) => r.reel_id));
    updateProfileStatsUI();
    if (shouldRender) renderFeed();
  } catch {
    // keep existing interactions on transient network error
  }
}

function formatCommentTime(iso) {
  if (!iso) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return 'now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h`;
  return `${Math.floor(diffHr / 24)}d`;
}

function updateReelCommentCountUI(reelId, count) {
  const item = shorts.find((r) => r.id === reelId);
  if (item) item.comments = Math.max(0, count);
  const countEl = feedEl && feedEl.querySelector(`[data-comment-count="${CSS.escape(reelId)}"]`);
  if (countEl) countEl.textContent = formatLikes(Math.max(0, count));
  if (commentsModalTitle && activeCommentsReelId === reelId) {
    commentsModalTitle.textContent = `${t('commentsTitle')} (${Math.max(0, count)})`;
  }
}

function renderCommentsList() {
  if (!commentsListEl) return;
  if (commentsLoading) {
    commentsListEl.innerHTML = `<p class="comments-empty">${escapeHtml(t('commentsLoading'))}</p>`;
    return;
  }
  if (commentsItems.length === 0) {
    commentsListEl.innerHTML = `<p class="comments-empty">${escapeHtml(t('commentsEmpty'))}</p>`;
    return;
  }
  commentsListEl.innerHTML = commentsItems
    .map((c) => {
      const displayName = c.author_full_name || c.author_username || t('profileDefaultName');
      const initials = computeInitials(c.author_full_name, c.author_username, '');
      const avatarHtml = c.author_avatar_url
        ? `<img src="${escapeHtml(c.author_avatar_url)}" alt="" />`
        : escapeHtml(initials);
      const isMine = Boolean(currentUser && c.user_id === currentUser.id);
      return `
        <div class="comment-item">
          <button
            type="button"
            class="comment-avatar-btn"
            data-comment-author="${escapeHtml(c.user_id)}"
            data-comment-id="${escapeHtml(c.id)}"
          >
            ${avatarHtml}
          </button>
          <div class="comment-body-col">
            <div class="comment-meta-row">
              <button
                type="button"
                class="comment-author-btn"
                data-comment-author="${escapeHtml(c.user_id)}"
                data-comment-id="${escapeHtml(c.id)}"
              >
                ${escapeHtml(displayName)}
              </button>
              <span class="comment-time">${escapeHtml(formatCommentTime(c.created_at))}</span>
            </div>
            <p class="comment-text">${escapeHtml(c.body)}</p>
          </div>
          ${
            isMine
              ? `<button type="button" class="comment-delete-btn" data-delete-comment="${escapeHtml(c.id)}" aria-label="Delete comment" title="Delete comment"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 6h18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" /><line x1="10" y1="11" x2="10" y2="17" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" /><line x1="14" y1="11" x2="14" y2="17" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" /></svg></button>`
              : ''
          }
        </div>
      `;
    })
    .join('');
}

async function loadReelCommentsWeb(reelId) {
  if (!sb || !reelId) {
    commentsItems = [];
    commentsLoading = false;
    renderCommentsList();
    return;
  }
  commentsLoading = true;
  renderCommentsList();
  try {
    const { data, error } = await sb.rpc('list_reel_comments', { target_reel_id: reelId });
    if (activeCommentsReelId !== reelId) return;
    commentsItems = !error && Array.isArray(data) ? data : [];
    updateReelCommentCountUI(reelId, commentsItems.length);
  } catch {
    if (activeCommentsReelId !== reelId) return;
    commentsItems = [];
  } finally {
    if (activeCommentsReelId === reelId) {
      commentsLoading = false;
      renderCommentsList();
    }
  }
}

let commentsCloseTimer = null;
let descriptionCloseTimer = null;

function openCommentsModal(reelId) {
  if (!commentsModal || !reelId || !feedEl) return;
  closeDescriptionModal(true);
  const targetCard = feedEl.querySelector(`.reel-card[data-id="${CSS.escape(reelId)}"]`);
  if (!targetCard) return;

  clearTimeout(commentsCloseTimer);
  activeCommentsReelId = reelId;
  commentsItems = [];
  const item = shorts.find((r) => r.id === reelId);
  if (commentsModalTitle) {
    commentsModalTitle.textContent = `${t('commentsTitle')} (${Math.max(0, (item && item.comments) || 0)})`;
  }
  if (commentsInput) {
    commentsInput.value = '';
    commentsInput.placeholder = t('commentsPlaceholder');
  }
  if (commentsSubmitBtn) {
    commentsSubmitBtn.setAttribute('aria-label', t('commentSend'));
    commentsSubmitBtn.title = t('commentSend');
    commentsSubmitBtn.disabled = true;
  }
  commentsModal.classList.remove('open');
  targetCard.appendChild(commentsModal);
  commentsModal.hidden = false;
  feedEl.classList.add('comments-open');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (activeCommentsReelId === reelId && commentsModal) {
        commentsModal.classList.add('open');
      }
    });
  });
  loadReelCommentsWeb(reelId);
}

function closeCommentsModal(immediate = false) {
  if (!commentsModal) return;
  clearTimeout(commentsCloseTimer);
  if (commentsInput && document.activeElement === commentsInput) {
    commentsInput.blur();
  }
  commentsModal.classList.remove('open');
  if (feedEl) feedEl.classList.remove('comments-open');
  activeCommentsReelId = null;

  const finalize = () => {
    if (!commentsModal) return;
    commentsModal.hidden = true;
    if (commentsModal.parentElement && commentsModal.parentElement !== document.body) {
      document.body.appendChild(commentsModal);
    }
  };

  if (immediate || commentsModal.hidden) {
    finalize();
  } else {
    commentsCloseTimer = setTimeout(finalize, 280);
  }
}

function openDescriptionModal(reelId) {
  if (!descriptionModal || !descriptionBodyEl || !reelId || !feedEl) return;
  closeCommentsModal(true);
  const targetCard = feedEl.querySelector(`.reel-card[data-id="${CSS.escape(reelId)}"]`);
  const rawItem = shorts.find((r) => r.id === reelId);
  if (!targetCard || !rawItem) return;

  const item = getLocalizedShort(rawItem);
  clearTimeout(descriptionCloseTimer);
  activeDescriptionReelId = reelId;
  if (descriptionModalTitle) {
    descriptionModalTitle.textContent = t('descriptionTitle');
  }

  const shortText = [item.title, item.lead].filter(Boolean).join(' ');
  const courseBtnHtml = item.course_id
    ? `
      <button
        type="button"
        class="desc-course-btn"
        data-desc-course="${escapeHtml(item.course_id)}"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span>${escapeHtml(t('viewCourse'))}</span>
      </button>
    `
    : '';

  descriptionBodyEl.innerHTML = `
    <p class="desc-text">${escapeHtml(shortText)}</p>
    ${courseBtnHtml}
  `;
  descriptionBodyEl.scrollTop = 0;

  descriptionModal.classList.remove('open');
  targetCard.appendChild(descriptionModal);
  descriptionModal.hidden = false;
  feedEl.classList.add('comments-open');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (activeDescriptionReelId === reelId && descriptionModal) {
        descriptionModal.classList.add('open');
      }
    });
  });
}

function closeDescriptionModal(immediate = false) {
  if (!descriptionModal) return;
  clearTimeout(descriptionCloseTimer);
  descriptionModal.classList.remove('open');
  if (feedEl && !activeCommentsReelId) {
    feedEl.classList.remove('comments-open');
  }
  activeDescriptionReelId = null;

  const finalize = () => {
    if (!descriptionModal) return;
    descriptionModal.hidden = true;
    if (descriptionModal.parentElement && descriptionModal.parentElement !== document.body) {
      document.body.appendChild(descriptionModal);
    }
  };

  if (immediate || descriptionModal.hidden) {
    finalize();
  } else {
    descriptionCloseTimer = setTimeout(finalize, 280);
  }
}

async function deleteReelCommentWeb(commentId) {
  if (!sb || !currentUser || !activeCommentsReelId || !commentId) return;
  const reelId = activeCommentsReelId;
  const { error } = await sb
    .from('reel_comments')
    .delete()
    .eq('id', commentId)
    .eq('user_id', currentUser.id);
  if (!error) {
    commentsItems = commentsItems.filter((c) => c.id !== commentId);
    updateReelCommentCountUI(reelId, commentsItems.length);
    renderCommentsList();
  }
}

function setPasswordVisibility(input, toggleBtn, visible) {
  if (!input || !toggleBtn) return;
  input.type = visible ? 'text' : 'password';
  toggleBtn.classList.toggle('is-visible', visible);
  toggleBtn.setAttribute('aria-pressed', String(visible));
  const label = visible ? t('hidePassword') : t('showPassword');
  toggleBtn.setAttribute('aria-label', label);
  toggleBtn.title = label;
}

function updatePasswordToggleLabels() {
  document.querySelectorAll('[data-password-toggle]').forEach((btn) => {
    const input = document.getElementById(btn.dataset.passwordToggle);
    const visible = Boolean(input && input.type === 'text');
    const label = visible ? t('hidePassword') : t('showPassword');
    btn.setAttribute('aria-label', label);
    btn.title = label;
  });
}

function resetPasswordVisibility(inputIds) {
  inputIds.forEach((id) => {
    const input = document.getElementById(id);
    const btn = document.querySelector(`[data-password-toggle="${id}"]`);
    setPasswordVisibility(input, btn, false);
  });
}

document.querySelectorAll('[data-password-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.passwordToggle);
    if (!input) return;
    setPasswordVisibility(input, btn, input.type === 'password');
  });
});

function setAuthModalMode(mode) {
  authMode = mode;
  const isSignup = mode === 'signup';
  const isSignin = mode === 'signin';
  const isForgot = mode === 'forgot';
  const isReset = mode === 'reset';

  if (isSignup) {
    authTitle.textContent = t('authTitleSignup');
    authSubmit.textContent = t('createAccount');
    authSwitch.textContent = t('authSwitchToSignin');
  } else if (isSignin) {
    authTitle.textContent = t('authTitleSignin');
    authSubmit.textContent = t('signIn');
    authSwitch.textContent = t('authSwitchToSignup');
  } else if (isForgot) {
    authTitle.textContent = t('authTitleForgot');
    authSubmit.textContent = t('sendResetLink');
    authSwitch.textContent = t('backToSignin');
  } else if (isReset) {
    authTitle.textContent = t('authTitleReset');
    authSubmit.textContent = t('updatePassword');
    authSwitch.textContent = t('backToSignin');
  }

  if (authSubtitle) {
    if (isForgot) {
      authSubtitle.textContent = t('authSubtitleForgot');
      authSubtitle.hidden = false;
    } else if (isReset) {
      authSubtitle.textContent = t('authSubtitleReset');
      authSubtitle.hidden = false;
    } else {
      authSubtitle.textContent = '';
      authSubtitle.hidden = true;
    }
  }

  const showOauth = isSignup || isSignin;
  if (authOauth) authOauth.hidden = !showOauth;
  if (authDivider) authDivider.hidden = !showOauth;

  authEmail.hidden = isReset;
  authEmail.required = !isReset;
  authEmail.type = isSignup ? 'email' : 'text';
  authEmail.autocomplete = isSignup ? 'email' : 'username';
  authEmail.placeholder = isSignup ? t('emailPlaceholder') : t('emailOrUsernamePlaceholder');

  const showPassword = isSignin || isReset;
  if (authPasswordWrap) authPasswordWrap.hidden = !showPassword;
  authPassword.hidden = !showPassword;
  authPassword.required = showPassword;
  authPassword.placeholder = isReset ? t('newPasswordPlaceholder') : t('passwordPlaceholder');
  authPassword.autocomplete = isReset ? 'new-password' : 'current-password';

  if (authConfirmPasswordWrap) authConfirmPasswordWrap.hidden = !isReset;
  if (authConfirmPassword) {
    authConfirmPassword.hidden = !isReset;
    authConfirmPassword.required = isReset;
    authConfirmPassword.placeholder = t('confirmNewPasswordPlaceholder');
    if (!isReset) authConfirmPassword.value = '';
  }

  if (authForgot) authForgot.hidden = !isSignin;

  resetPasswordVisibility(['auth-password', 'auth-confirm-password']);
  if (!showPassword) {
    authPassword.value = '';
  }
  authMessage.hidden = true;
}

function renderUsernameStatus() {
  if (!signupUsernameStatus || !signupUsernameInput) return;
  signupUsernameInput.classList.remove('input-valid', 'input-invalid');
  signupUsernameStatus.className = 'field-status';

  if (usernameCheckState === 'idle') {
    signupUsernameStatus.hidden = true;
    signupUsernameStatus.textContent = '';
    return;
  }

  signupUsernameStatus.hidden = false;
  if (usernameCheckState === 'checking') {
    signupUsernameStatus.textContent = t('usernameChecking');
  } else if (usernameCheckState === 'available') {
    signupUsernameStatus.classList.add('field-status-success');
    signupUsernameStatus.textContent = `✓ ${t('usernameAvailable')}`;
    signupUsernameInput.classList.add('input-valid');
  } else if (usernameCheckState === 'taken') {
    signupUsernameStatus.classList.add('field-status-error');
    signupUsernameStatus.textContent = `✕ ${t('usernameTaken')}`;
    signupUsernameInput.classList.add('input-invalid');
  } else if (usernameCheckState === 'invalid') {
    signupUsernameStatus.classList.add('field-status-error');
    signupUsernameStatus.textContent = t('usernameInvalid');
    signupUsernameInput.classList.add('input-invalid');
  } else if (usernameCheckState === 'error') {
    signupUsernameStatus.classList.add('field-status-error');
    signupUsernameStatus.textContent = t('usernameCheckFailed');
    signupUsernameInput.classList.add('input-invalid');
  }
}

function updatePasswordMismatchUI() {
  if (!signupPasswordStatus || !signupPasswordInput || !signupConfirmPasswordInput) return;
  const mismatch =
    signupConfirmPasswordInput.value.length > 0 &&
    signupPasswordInput.value !== signupConfirmPasswordInput.value;
  signupConfirmPasswordInput.classList.toggle('input-invalid', mismatch);
  signupPasswordStatus.hidden = !mismatch;
  signupPasswordStatus.textContent = mismatch ? t('passwordsMismatch') : '';
}

function showSignupMsg(text, isInfo = false) {
  if (!signupMessage) return;
  signupMessage.textContent = text;
  signupMessage.className = isInfo ? 'auth-message info' : 'auth-message';
  signupMessage.hidden = false;
}

async function checkUsernameAvailabilityWeb(username) {
  if (!sb) {
    return { available: null, error: 'CONFIG_MISSING' };
  }
  const { data, error } = await sb.rpc('is_username_available', {
    candidate: username.trim(),
  });
  if (error) {
    return { available: null, error: error.message };
  }
  return { available: Boolean(data) };
}

function openCompleteSignupPage(email) {
  pendingSignupEmail = email;
  if (signupEmailInput) signupEmailInput.value = email;
  if (signupUsernameInput) signupUsernameInput.value = '';
  if (signupNameInput) signupNameInput.value = '';
  if (signupDobInput) signupDobInput.value = '';
  if (signupPasswordInput) signupPasswordInput.value = '';
  if (signupConfirmPasswordInput) signupConfirmPasswordInput.value = '';
  resetPasswordVisibility(['signup-password', 'signup-confirm-password']);
  if (signupMessage) signupMessage.hidden = true;
  if (signupGotoSigninBtn) signupGotoSigninBtn.hidden = true;
  usernameCheckState = 'idle';
  renderUsernameStatus();
  updatePasswordMismatchUI();
  closeAuthModal();
  showView('signup', false);
  if (signupUsernameInput) signupUsernameInput.focus();
}

function openAuthModal(mode) {
  if (currentUser && mode !== 'reset') {
    showView('feed', true);
    return;
  }
  setAuthModalMode(mode);
  authModal.hidden = false;
  if (mode === 'reset') {
    authPassword.focus();
  } else {
    authEmail.focus();
  }
}

function closeAuthModal() {
  if (document.activeElement && typeof document.activeElement.blur === 'function') {
    document.activeElement.blur();
  }
  authModal.hidden = true;
  if (authMode === 'reset') {
    isPasswordRecoveryMode = false;
  }
}

function showAuthMsg(text, isInfo = false) {
  authMessage.textContent = text;
  authMessage.className = isInfo ? 'auth-message info' : 'auth-message';
  authMessage.hidden = false;
}

function computeInitials(fullName, username, email) {
  const source = (fullName || username || email || 'D').trim();
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 1).toUpperCase() || 'D';
}

function formatCourseGradient(gradient) {
  if (Array.isArray(gradient) && gradient.length >= 3) {
    return `linear-gradient(155deg, ${gradient[0]} 0%, ${gradient[1]} 52%, ${gradient[2]} 100%)`;
  }
  return 'linear-gradient(155deg, #10153A 0%, #2F1F78 52%, #681D82 100%)';
}

function formatStudentsCount(count) {
  const n = Number(count) || 0;
  return `${n} ${n === 1 ? t('courseStudentSingle') : t('courseStudentPlural')}`;
}

function getCourseAuthorLabel(course) {
  return course.author_full_name || course.author_username || t('profileDefaultName');
}

function renderCourseCardHtml(course) {
  const authorLabel = getCourseAuthorLabel(course);
  const subscribedHtml = course.is_subscribed
    ? `<span class="course-subscribed-badge">✓ ${escapeHtml(t('subscribed'))}</span>`
    : '';
  return `
    <button
      type="button"
      class="course-card"
      style="background: ${course.bg};"
      data-open-course="${escapeHtml(course.id)}"
    >
      <div class="course-card-top">
        <span class="course-topic-pill">${escapeHtml(course.topic || t('navCourses'))}</span>
        ${subscribedHtml}
      </div>
      <span class="course-card-title">${escapeHtml(course.title)}</span>
      ${
        course.subtitle
          ? `<span class="course-card-subtitle">${escapeHtml(course.subtitle)}</span>`
          : ''
      }
      <div class="course-card-meta">
        <span>${escapeHtml(t('courseBy'))} ${escapeHtml(authorLabel)}</span>
        <span>${escapeHtml(formatStudentsCount(course.subscribers_count))}</span>
      </div>
    </button>
  `;
}

function isViewingOwnProfile() {
  return !viewedProfile || (currentUser && viewedProfile.id === currentUser.id);
}

function getActiveProfileId() {
  if (viewedProfile && viewedProfile.id) return viewedProfile.id;
  return currentUser ? currentUser.id : null;
}

function getShortsForProfile(profileId) {
  if (!profileId) return [];
  return shorts
    .filter((s) => s.author_id === profileId)
    .map((s) => getLocalizedShort(s));
}

function getCoursesForProfile(profileId) {
  if (!profileId) return [];
  return coursesCatalog.filter((c) => c.author_id === profileId);
}

function renderSubscribedCourses() {
  if (!subscribedCoursesListEl) return;
  const subscribed = coursesCatalog.filter((c) => c.is_subscribed);
  const hasCourses = subscribed.length > 0;
  if (coursesPanel) {
    coursesPanel.classList.toggle('app-panel-top', hasCourses);
  }
  if (coursesPageWrapEl) {
    coursesPageWrapEl.hidden = !hasCourses;
  }
  if (coursesEmptyCardEl) {
    coursesEmptyCardEl.hidden = hasCourses;
  }
  subscribedCoursesListEl.innerHTML = subscribed.map(renderCourseCardHtml).join('');
}

function renderCourseDetail() {
  if (!courseDetailBodyEl) return;
  const course = coursesCatalog.find((c) => c.id === activeCourseId);
  if (!course) {
    courseDetailBodyEl.innerHTML = `<p class="search-empty">${escapeHtml(t('courseNotFound'))}</p>`;
    return;
  }
  const authorLabel = getCourseAuthorLabel(course);
  const authorInitials = computeInitials(
    course.author_full_name,
    course.author_username,
    ''
  );
  const authorAvatarHtml = course.author_avatar_url
    ? `<img src="${escapeHtml(course.author_avatar_url)}" alt="" />`
    : escapeHtml(authorInitials);
  const lessons = Array.isArray(course.lessons) ? course.lessons : [];
  const subBtnClass = course.is_subscribed
    ? 'btn btn-secondary course-subscribe-btn'
    : 'btn btn-primary course-subscribe-btn';
  const subBtnLabel = course.is_subscribed ? `✓ ${t('subscribed')}` : t('subscribe');

  courseDetailBodyEl.innerHTML = `
    <div class="course-hero-card" style="background: ${course.bg};">
      <div class="course-card-top">
        <span class="course-topic-pill">${escapeHtml(course.topic || t('navCourses'))}</span>
        <span class="course-subscribed-badge">${escapeHtml(formatStudentsCount(course.subscribers_count))}</span>
      </div>
      <h1 class="course-hero-title">${escapeHtml(course.title)}</h1>
      ${
        course.subtitle
          ? `<p class="course-hero-subtitle">${escapeHtml(course.subtitle)}</p>`
          : ''
      }
      <div class="course-hero-footer">
        <button
          type="button"
          class="course-author-btn"
          data-open-profile="${escapeHtml(course.author_id)}"
        >
          <span class="course-author-avatar">${authorAvatarHtml}</span>
          <span class="course-author-label">${escapeHtml(t('courseBy'))} ${escapeHtml(authorLabel)}</span>
        </button>
      </div>
    </div>

    <button
      type="button"
      class="${subBtnClass}"
      data-toggle-subscribe="${escapeHtml(course.id)}"
      ${courseSubscribeBusy ? 'disabled' : ''}
    >
      ${escapeHtml(subBtnLabel)}
    </button>

    ${
      course.description
        ? `
          <div class="course-section-card">
            <h2 class="course-section-title">${escapeHtml(t('courseAbout'))}</h2>
            <p class="course-description-text">${escapeHtml(course.description)}</p>
          </div>
        `
        : ''
    }

    ${
      lessons.length > 0
        ? `
          <div class="course-section-card">
            <h2 class="course-section-title">${escapeHtml(t('courseLessons'))} (${lessons.length})</h2>
            <div class="course-lessons-list">
              ${lessons
                .map(
                  (lesson, idx) => `
                    <div class="course-lesson-item">
                      <span class="course-lesson-num">${idx + 1}</span>
                      <span class="course-lesson-title">${escapeHtml(lesson.title || lesson)}</span>
                      ${
                        lesson.duration
                          ? `<span class="course-lesson-duration">${escapeHtml(lesson.duration)}</span>`
                          : ''
                      }
                    </div>
                  `
                )
                .join('')}
            </div>
          </div>
        `
        : ''
    }
  `;
}

async function loadCoursesCatalog() {
  if (!sb || !currentUser) {
    coursesCatalog = [];
    renderSubscribedCourses();
    updateProfileStatsUI();
    return;
  }
  try {
    const { data, error } = await sb.rpc('list_courses', { q: '' });
    if (!error && Array.isArray(data)) {
      coursesCatalog = data.map((row) => ({
        ...row,
        subscribers_count: Number(row.subscribers_count) || 0,
        is_subscribed: Boolean(row.is_subscribed),
        lessons: Array.isArray(row.lessons) ? row.lessons : [],
        bg: formatCourseGradient(row.gradient),
      }));
    }
  } catch {
    // keep existing catalog on transient error
  }
  renderSubscribedCourses();
  updateProfileStatsUI();
  if (activeFeedTab === 'course-detail') renderCourseDetail();
  if (activeFeedTab === 'search') renderSearchResults();
  if (searchSuggestionsOpen) renderSearchSuggestionsTray();
}

async function refreshOwnPublicStats() {
  if (!sb || !currentUser) return;
  try {
    const { data } = await sb.rpc('get_public_profile', { target_id: currentUser.id });
    const row = Array.isArray(data) ? data[0] : data;
    if (row) {
      ownStudentsCount = Number(row.students_count) || 0;
      if (isViewingOwnProfile()) updateProfileStatsUI();
    }
  } catch {
    // ignore transient error
  }
}

function matchesCourseQuery(course, rawQuery) {
  const q = String(rawQuery || '').trim().toLowerCase().replace(/^#/, '');
  if (!q) return false;
  const title = String(course.title || '').toLowerCase();
  const topic = String(course.topic || '').toLowerCase();
  if (q.includes(' ')) {
    return title.startsWith(q) || title.includes(` ${q}`);
  }
  const words = `${title} ${topic}`.split(/[\s\-_/·]+/).filter(Boolean);
  return words.some((w) => w.startsWith(q));
}

function matchesHashtagQuery(hashtagName, rawQuery) {
  const q = String(rawQuery || '').trim().toLowerCase().replace(/^#/, '');
  if (!q) return false;
  return String(hashtagName || '')
    .replace(/^#/, '')
    .toLowerCase()
    .startsWith(q);
}

function pushNavSnapshot() {
  const snapshot = {
    tab: activeFeedTab,
    viewedProfile: viewedProfile ? { ...viewedProfile } : null,
    activeCourseId,
    searchQuery,
    searchSubmitted,
    activeSearchTab,
  };
  const last = navHistory[navHistory.length - 1];
  if (
    last &&
    last.tab === snapshot.tab &&
    (last.viewedProfile && last.viewedProfile.id) === (snapshot.viewedProfile && snapshot.viewedProfile.id) &&
    last.activeCourseId === snapshot.activeCourseId
  ) {
    return;
  }
  navHistory.push(snapshot);
  if (navHistory.length > 20) navHistory.shift();
}

function goBackInApp(fallbackTab = 'feed') {
  closeSearchSuggestionsTray();
  const prev = navHistory.pop();
  if (!prev) {
    viewedProfile = null;
    activeCourseId = null;
    setActiveFeedTab(fallbackTab);
    return;
  }
  viewedProfile = prev.viewedProfile;
  activeCourseId = prev.activeCourseId;
  searchQuery = prev.searchQuery || '';
  searchSubmitted = Boolean(prev.searchSubmitted);
  activeSearchTab = prev.activeSearchTab || 'courses';
  if (feedSearchInput) feedSearchInput.value = searchQuery;
  if (feedSearchClear) feedSearchClear.hidden = searchQuery.length === 0;
  setActiveFeedTab(prev.tab);
  if (prev.tab === 'search' && feedTopbar) {
    feedTopbar.classList.add('search-open');
  }
}

async function refreshViewedProfileData(profileId) {
  if (!sb || !profileId) return;
  try {
    const { data } = await sb.rpc('get_public_profile_v2', { target_id: profileId });
    const row = Array.isArray(data) ? data[0] : data;
    if (row && viewedProfile && viewedProfile.id === profileId) {
      viewedProfile = {
        id: row.id,
        username: row.username || '',
        full_name: row.full_name || '',
        avatar_url: row.avatar_url || '',
        bio: row.bio || '',
        students_count: Number(row.students_count) || 0,
        courses_count: Number(row.courses_count) || 0,
      };
      if (activeFeedTab === 'profile') renderUserProfile();
    }
  } catch {
    // keep fallback profile visible
  }
}

async function openProfileById(profileId, fallback) {
  if (!profileId) return;
  closeSearchSuggestionsTray();
  if (feedTopbar) feedTopbar.classList.remove('search-open');
  if (feedSearchInput && document.activeElement === feedSearchInput) {
    feedSearchInput.blur();
  }

  const alreadyViewingSameProfile =
    activeFeedTab === 'profile' && getActiveProfileId() === profileId;
  if (!alreadyViewingSameProfile) {
    pushNavSnapshot();
  }

  if (currentUser && profileId === currentUser.id) {
    viewedProfile = null;
    setActiveFeedTab('profile');
    refreshOwnPublicStats();
    return;
  }

  viewedProfile = {
    id: profileId,
    username: (fallback && fallback.username) || '',
    full_name: (fallback && fallback.full_name) || '',
    avatar_url: (fallback && fallback.avatar_url) || '',
    students_count: 0,
    courses_count: getCoursesForProfile(profileId).length,
  };
  setActiveFeedTab('profile');
  refreshViewedProfileData(profileId);
}

function openCourseDetail(courseId) {
  if (!courseId) return;
  closeSearchSuggestionsTray();
  if (feedTopbar) feedTopbar.classList.remove('search-open');
  if (feedSearchInput && document.activeElement === feedSearchInput) {
    feedSearchInput.blur();
  }
  if (!(activeFeedTab === 'course-detail' && activeCourseId === courseId)) {
    pushNavSnapshot();
  }
  activeCourseId = courseId;
  setActiveFeedTab('course-detail');
  renderCourseDetail();
}

async function toggleCourseSubscription(courseId) {
  if (!sb || !currentUser || courseSubscribeBusy) return;
  const course = coursesCatalog.find((c) => c.id === courseId);
  if (!course) return;
  courseSubscribeBusy = true;
  renderCourseDetail();

  try {
    if (course.is_subscribed) {
      const { error } = await sb
        .from('course_subscriptions')
        .delete()
        .eq('user_id', currentUser.id)
        .eq('course_id', courseId);
      if (!error) {
        course.is_subscribed = false;
        course.subscribers_count = Math.max(0, (Number(course.subscribers_count) || 0) - 1);
      }
    } else {
      const { error } = await sb
        .from('course_subscriptions')
        .upsert({ user_id: currentUser.id, course_id: courseId });
      if (!error) {
        course.is_subscribed = true;
        course.subscribers_count = (Number(course.subscribers_count) || 0) + 1;
      }
    }
  } catch {
    // ignore transient error
  } finally {
    courseSubscribeBusy = false;
    renderCourseDetail();
    renderSubscribedCourses();
    if (activeFeedTab === 'search') renderSearchResults();
    refreshOwnPublicStats();
    if (viewedProfile && viewedProfile.id === course.author_id) {
      refreshViewedProfileData(course.author_id);
    }
  }
}

function updateProfileStatsUI() {
  const own = isViewingOwnProfile();
  const targetId = getActiveProfileId();
  const targetShorts = getShortsForProfile(targetId);
  const targetCourses = getCoursesForProfile(targetId);
  if (own) {
    profileOwnShorts = targetShorts;
    profileOwnCourses = targetCourses;
  }
  const studentsCount = own
    ? ownStudentsCount
    : Number(viewedProfile && viewedProfile.students_count) || 0;
  const coursesCount = own
    ? targetCourses.length
    : Math.max(targetCourses.length, Number(viewedProfile && viewedProfile.courses_count) || 0);

  if (profileStudentsCountEl) profileStudentsCountEl.textContent = String(studentsCount);
  if (profileShortsCountEl) profileShortsCountEl.textContent = String(targetShorts.length);
  if (profileCoursesCountEl) profileCoursesCountEl.textContent = String(coursesCount);
  renderProfileShorts();
  renderProfileCourses();
  renderProfileSavedShorts();
}

function renderShortTileHtml(item) {
  const isLiked = likedIds.has(item.id);
  const wasInit = initialLikedIds.has(item.id);
  const likeCount = Math.max(0, (item.likes || 0) + (isLiked ? 1 : 0) - (wasInit ? 1 : 0));
  const videoUrl =
    item.video_url || DEFAULT_VIDEO_BY_ID[item.id] || FALLBACK_SHORT_VIDEO_URL;
  return `
    <button
      type="button"
      class="profile-short-tile"
      style="background: ${item.bg};"
      data-open-short="${escapeHtml(item.id)}"
      aria-label="${escapeHtml(item.title)}"
    >
      <video
        class="profile-short-tile-video"
        src="${escapeHtml(videoUrl)}#t=0.001"
        muted
        playsinline
        webkit-playsinline
        preload="metadata"
      ></video>
      <span class="profile-short-tile-top">
        <span class="profile-short-tile-play" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <polygon points="6,4 20,12 6,20" />
          </svg>
        </span>
      </span>
      <span class="profile-short-tile-bottom">
        <span class="profile-short-tile-likes">♥ ${escapeHtml(formatLikes(likeCount))}</span>
      </span>
    </button>
  `;
}

function renderProfileShorts() {
  if (!profileShortsList) return;
  const list = getShortsForProfile(getActiveProfileId());
  profileShortsList.classList.toggle('is-empty', list.length === 0);
  if (list.length === 0) {
    profileShortsList.innerHTML = `
      <div class="profile-section-empty">
        <p class="profile-section-empty-text">${t('profileShortsEmpty')}</p>
      </div>
    `;
    return;
  }

  profileShortsList.innerHTML = list.map(renderShortTileHtml).join('');
}

function renderProfileSavedShorts() {
  if (!savedShortsListEl) return;
  const list = shorts
    .filter((s) => savedIds.has(s.id))
    .map((s) => getLocalizedShort(s));
  const hasSaved = list.length > 0;
  if (savedPanel) {
    savedPanel.classList.toggle('app-panel-top', hasSaved);
  }
  if (savedPageWrapEl) {
    savedPageWrapEl.hidden = !hasSaved;
  }
  if (savedEmptyCardEl) {
    savedEmptyCardEl.hidden = hasSaved;
  }
  savedShortsListEl.innerHTML = list.map(renderShortTileHtml).join('');
}

function renderProfileCourses() {
  if (!profileCoursesList) return;
  const list = getCoursesForProfile(getActiveProfileId());
  if (list.length === 0) {
    profileCoursesList.innerHTML = `
      <div class="profile-section-empty">
        <p class="profile-section-empty-text">${t('profileCoursesEmpty')}</p>
      </div>
    `;
    return;
  }

  profileCoursesList.innerHTML = list.map(renderCourseCardHtml).join('');
}

function setActiveProfileSection(section) {
  activeProfileSection = section === 'courses' ? 'courses' : 'shorts';
  if (profileShortsSection) profileShortsSection.hidden = activeProfileSection !== 'shorts';
  if (profileCoursesSection) profileCoursesSection.hidden = activeProfileSection !== 'courses';
  document.querySelectorAll('[data-profile-section]').forEach((btn) => {
    const isActive = btn.dataset.profileSection === activeProfileSection;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
}

function showProfileEditMsg(text, isInfo = false) {
  if (!profileEditMessage) return;
  profileEditMessage.textContent = text;
  profileEditMessage.className = isInfo ? 'auth-message info' : 'auth-message';
  profileEditMessage.hidden = false;
}

let profileEditInitialName = '';
let profileEditInitialBio = '';

function updateProfileEditSaveState() {
  if (!profileEditSaveBtn) return;
  const curName = editProfileNameInput ? editProfileNameInput.value.trim() : '';
  const curBio = editProfileBioInput ? editProfileBioInput.value.trim() : '';
  const changed = curName !== profileEditInitialName || curBio !== profileEditInitialBio;
  profileEditSaveBtn.disabled = !changed;
}

function openProfileEditor() {
  const meta = (currentUser && currentUser.user_metadata) || {};
  const username = (currentProfile && currentProfile.username) || meta.username || '';
  const fullName =
    (currentProfile && currentProfile.full_name) || meta.full_name || meta.name || '';
  const bio = (currentProfile && currentProfile.bio) || meta.bio || '';
  const dob = (currentProfile && currentProfile.date_of_birth) || meta.date_of_birth || '';

  profileEditInitialName = fullName.trim();
  profileEditInitialBio = bio.trim();

  if (editProfileUsernameInput) editProfileUsernameInput.value = username;
  if (editProfileNameInput) editProfileNameInput.value = fullName;
  if (editProfileBioInput) {
    editProfileBioInput.value = bio;
    editProfileBioInput.placeholder = t('bioPlaceholder');
  }
  if (editProfileDobInput) editProfileDobInput.value = dob;
  if (profileEditMessage) profileEditMessage.hidden = true;
  updateProfileEditSaveState();
  closeAvatarMenu();
  setActiveFeedTab('edit-profile');
  if (editProfileNameInput) editProfileNameInput.focus();
}

function closeProfileEditor() {
  closeAvatarMenu();
  if (profileEditMessage) profileEditMessage.hidden = true;
  setActiveFeedTab('profile');
}

function renderUserProfile() {
  const own = isViewingOwnProfile();
  const meta = (currentUser && currentUser.user_metadata) || {};
  const ownFullName = (currentProfile && currentProfile.full_name) || meta.full_name || meta.name || '';
  const ownUsername = (currentProfile && currentProfile.username) || meta.username || '';
  const ownEmail = (currentProfile && currentProfile.email) || (currentUser && currentUser.email) || '';
  const ownAvatarUrl = (currentProfile && currentProfile.avatar_url) || meta.avatar_url || meta.picture || '';
  const ownBio = (currentProfile && currentProfile.bio) || meta.bio || '';
  const ownInitials = computeInitials(ownFullName, ownUsername, ownEmail);

  const fullName = own ? ownFullName : (viewedProfile && viewedProfile.full_name) || '';
  const username = own ? ownUsername : (viewedProfile && viewedProfile.username) || '';
  const email = own ? ownEmail : '';
  const avatarUrl = own ? ownAvatarUrl : (viewedProfile && viewedProfile.avatar_url) || '';
  const bio = own ? ownBio : (viewedProfile && viewedProfile.bio) || '';
  const initials = computeInitials(fullName, username, email);

  if (profileViewBackWrap) profileViewBackWrap.hidden = own && navHistory.length === 0;
  if (profileEditBtn) profileEditBtn.hidden = !own;
  if (profileShortsCreateWrap) profileShortsCreateWrap.hidden = !own;
  if (profileCoursesCreateWrap) profileCoursesCreateWrap.hidden = !own;

  const paintAvatarSlot = (wrap, url, fallbackInitials) => {
    const img = wrap.querySelector('[data-user-avatar-img]');
    const initialsEl = wrap.querySelector('[data-user-avatar-initials]');
    if (img && url) {
      img.src = url;
      img.hidden = false;
      if (initialsEl) initialsEl.hidden = true;
    } else {
      if (img) img.hidden = true;
      if (initialsEl) {
        initialsEl.textContent = fallbackInitials;
        initialsEl.hidden = false;
      }
    }
  };

  document.querySelectorAll('[data-user-avatar]').forEach((wrap) => {
    paintAvatarSlot(wrap, avatarUrl, initials);
  });
  document.querySelectorAll('[data-own-user-avatar]').forEach((wrap) => {
    paintAvatarSlot(wrap, ownAvatarUrl, ownInitials);
  });

  if (profileNameEl) {
    profileNameEl.textContent = fullName || username || t('profileDefaultName');
  }
  if (profileUsernameEl) {
    profileUsernameEl.textContent = username ? `@${username}` : '';
    profileUsernameEl.hidden = !username;
  }
  if (profileBioEl) {
    profileBioEl.textContent = bio;
    profileBioEl.hidden = !bio;
  }
  updateProfileStatsUI();
}

async function loadUserProfile(user) {
  if (!sb || !user) {
    currentProfile = null;
    ownStudentsCount = 0;
    viewedProfile = null;
    coursesCatalog = [];
    renderSubscribedCourses();
    renderUserProfile();
    return;
  }
  try {
    const { data } = await sb
      .from('profiles')
      .select('email, username, full_name, bio, date_of_birth, avatar_url, avatar_original_url, avatar_crop')
      .eq('id', user.id)
      .maybeSingle();
    currentProfile = data || null;
  } catch {
    currentProfile = null;
  }
  renderUserProfile();
  loadShortsFromSupabase(true);
  loadCoursesCatalog();
  refreshOwnPublicStats();
}

function openAppSidebar() {
  if (!appSidebar) return;
  appSidebar.classList.add('open');
  if (sidebarBackdrop) sidebarBackdrop.hidden = false;
  if (feedMenuToggle) {
    feedMenuToggle.classList.add('open');
    feedMenuToggle.setAttribute('aria-expanded', 'true');
  }
}

function closeAppSidebar() {
  if (!appSidebar) return;
  appSidebar.classList.remove('open');
  if (sidebarBackdrop) sidebarBackdrop.hidden = true;
  if (feedMenuToggle) {
    feedMenuToggle.classList.remove('open');
    feedMenuToggle.setAttribute('aria-expanded', 'false');
  }
}

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getHashtagsFromShorts() {
  const map = new Map();
  shorts.forEach((raw) => {
    const item = getLocalizedShort(raw);
    const tag = getShortHashtag(item);
    if (!tag) return;
    map.set(tag, (map.get(tag) || 0) + 1);
  });
  return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
}

function hasSearchInput(query) {
  return (
    String(query || '').replace(
      /[^a-zA-Z0-9\u00C0-\u024F\u0600-\u06FF\u0400-\u04FF\u4E00-\u9FFF]/g,
      ''
    ).length > 0
  );
}

function openSearchSuggestionsTray() {
  if (!searchSuggestionsTray || !hasSearchInput(searchQuery) || searchSubmitted || feedView.hidden) {
    closeSearchSuggestionsTray();
    return;
  }
  searchSuggestionsOpen = true;
  renderSearchSuggestionsTray();
  searchSuggestionsTray.classList.add('open');
  searchSuggestionsTray.setAttribute('aria-hidden', 'false');
  if (searchSuggestionsBackdrop) searchSuggestionsBackdrop.hidden = false;
}

function closeSearchSuggestionsTray() {
  searchSuggestionsOpen = false;
  if (searchSuggestionsTray) {
    searchSuggestionsTray.classList.remove('open');
    searchSuggestionsTray.setAttribute('aria-hidden', 'true');
  }
  if (searchSuggestionsBackdrop) searchSuggestionsBackdrop.hidden = true;
}

async function fetchSearchProfilesWeb(query) {
  if (!hasSearchInput(query)) {
    searchProfilesToken++;
    searchProfilesCache = [];
    searchProfilesLastQuery = '';
    searchProfilesLoading = false;
    if (searchSuggestionsOpen) renderSearchSuggestionsTray();
    if (activeFeedTab === 'search') renderSearchResults();
    return;
  }
  if (!sb) {
    searchProfilesCache = [];
    searchProfilesLastQuery = '';
    if (searchSuggestionsOpen) renderSearchSuggestionsTray();
    if (activeFeedTab === 'search') renderSearchResults();
    return;
  }
  const trimmed = query.trim();
  const myToken = ++searchProfilesToken;
  searchProfilesLoading = true;
  if (searchSuggestionsOpen) renderSearchSuggestionsTray();
  if (activeFeedTab === 'search') renderSearchResults();
  try {
    const { data, error } = await sb.rpc('search_profiles', { q: trimmed });
    if (myToken !== searchProfilesToken) return;
    searchProfilesCache = !error && Array.isArray(data) ? data : [];
    searchProfilesLastQuery = trimmed;
  } catch {
    if (myToken !== searchProfilesToken) return;
    searchProfilesCache = [];
    searchProfilesLastQuery = '';
  } finally {
    if (myToken === searchProfilesToken) {
      searchProfilesLoading = false;
      if (searchSuggestionsOpen) renderSearchSuggestionsTray();
      if (activeFeedTab === 'search') renderSearchResults();
    }
  }
}

function setActiveSearchTab(tab) {
  activeSearchTab = tab;
  document.querySelectorAll('[data-search-tab]').forEach((btn) => {
    const isActive = btn.dataset.searchTab === tab;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
  if (searchSubmitted && tab === 'profiles' && hasSearchInput(searchQuery)) {
    if (searchProfilesLastQuery !== searchQuery.trim()) {
      fetchSearchProfilesWeb(searchQuery);
    }
  } else if (!hasSearchInput(searchQuery)) {
    searchProfilesToken++;
    searchProfilesCache = [];
    searchProfilesLastQuery = '';
    searchProfilesLoading = false;
  }
  renderSearchResults();
}

function submitFeedSearch(preferredTab) {
  if (!hasSearchInput(searchQuery)) return;
  clearTimeout(searchProfilesTimer);
  searchSubmitted = true;
  closeSearchSuggestionsTray();
  if (preferredTab) {
    activeSearchTab = preferredTab;
    document.querySelectorAll('[data-search-tab]').forEach((btn) => {
      const isActive = btn.dataset.searchTab === preferredTab;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
  }
  if (feedSearchInput && document.activeElement === feedSearchInput) {
    feedSearchInput.blur();
  }
  if (activeFeedTab !== 'search') {
    setActiveFeedTab('search');
  } else {
    renderSearchResults();
  }
  if (activeSearchTab === 'profiles' && searchProfilesLastQuery !== searchQuery.trim()) {
    fetchSearchProfilesWeb(searchQuery);
  }
}

function renderSearchSuggestionsTray() {
  if (!searchSuggestionsListEl || !searchSuggestionsFooterEl) return;
  if (!hasSearchInput(searchQuery) || searchSubmitted) {
    searchSuggestionsListEl.innerHTML = '';
    searchSuggestionsFooterEl.innerHTML = '';
    return;
  }
  const trimmed = searchQuery.trim();
  const q = trimmed.toLowerCase().replace(/^#/, '');
  const matchedCourses = coursesCatalog
    .filter((c) => matchesCourseQuery(c, trimmed))
    .slice(0, 5);
  const matchedProfiles = searchProfilesCache.slice(0, 6);
  const matchedHashtags = getHashtagsFromShorts()
    .filter((h) => matchesHashtagQuery(h.name, trimmed))
    .slice(0, 5);
  const listParts = [];

  if (matchedCourses.length > 0) {
    listParts.push(`
      <div class="search-suggestion-group">
        <span class="search-suggestion-heading">${escapeHtml(t('navCourses'))}</span>
        ${matchedCourses
          .map(
            (c) => `
              <button
                type="button"
                class="search-suggestion-row"
                data-suggest-course-id="${escapeHtml(c.id)}"
              >
                <span class="search-suggestion-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
                <span class="search-profile-info">
                  <span class="search-profile-name">${escapeHtml(c.title)}</span>
                  <span class="search-domain-count">${escapeHtml(t('courseBy'))} ${escapeHtml(getCourseAuthorLabel(c))}</span>
                </span>
              </button>
            `
          )
          .join('')}
      </div>
    `);
  }

  if (matchedProfiles.length > 0) {
    listParts.push(`
      <div class="search-suggestion-group">
        <span class="search-suggestion-heading">${escapeHtml(t('searchTabProfiles'))}</span>
        ${matchedProfiles
          .map((p) => {
            const displayName = p.full_name || p.username || t('profileDefaultName');
            const initials = computeInitials(p.full_name, p.username, '');
            const avatarInner = p.avatar_url
              ? `<img src="${escapeHtml(p.avatar_url)}" alt="" />`
              : escapeHtml(initials);
            const handleHtml = p.username
              ? `<span class="search-profile-handle">@${escapeHtml(p.username)}</span>`
              : '';
            return `
              <button
                type="button"
                class="search-suggestion-row"
                data-suggest-profile-id="${escapeHtml(p.id)}"
              >
                <span class="search-profile-avatar">${avatarInner}</span>
                <span class="search-profile-info">
                  <span class="search-profile-name">${escapeHtml(displayName)}</span>
                  ${handleHtml}
                </span>
              </button>
            `;
          })
          .join('')}
      </div>
    `);
  } else if (searchProfilesLoading) {
    listParts.push(
      `<p class="search-suggestion-status">${escapeHtml(t('searchSuggestionsLoading'))}</p>`
    );
  }

  if (matchedHashtags.length > 0) {
    listParts.push(`
      <div class="search-suggestion-group">
        <span class="search-suggestion-heading">${escapeHtml(t('searchTabHashtags'))}</span>
        ${matchedHashtags
          .map(
            (h) => `
              <button
                type="button"
                class="search-suggestion-row"
                data-suggest-hashtag="${escapeHtml(h.name)}"
              >
                <span class="search-suggestion-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="6" cy="6" r="3" stroke="currentColor" stroke-width="2" />
                    <circle cx="6" cy="18" r="3" stroke="currentColor" stroke-width="2" />
                    <line x1="20" y1="4" x2="8.12" y2="15.88" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                    <line x1="14.47" y1="14.48" x2="20" y2="20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                    <line x1="8.12" y1="8.12" x2="12" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
                <span class="search-profile-info">
                  <span class="search-profile-name">${escapeHtml(h.name)}</span>
                  <span class="search-domain-count">${h.count} ${escapeHtml(h.count === 1 ? t('demoSingle') : t('demoPlural'))}</span>
                </span>
              </button>
            `
          )
          .join('')}
      </div>
    `);
  }

  searchSuggestionsListEl.innerHTML = listParts.join('');
  searchSuggestionsFooterEl.innerHTML = `
    <button
      type="button"
      class="search-suggestion-row search-suggestion-footer-row"
      data-suggest-submit="1"
    >
      <span class="search-suggestion-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2" />
          <path d="M20 20l-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
      </span>
      <span class="search-suggestion-query">${escapeHtml(t('searchForQuery'))} “${escapeHtml(trimmed)}”</span>
    </button>
  `;
}

function renderSearchResults() {
  if (!searchResultsEl) return;
  const hasInput = hasSearchInput(searchQuery);
  if (searchTabsEl) {
    searchTabsEl.hidden = !(hasInput && searchSubmitted);
  }
  if (!hasInput || !searchSubmitted) {
    searchResultsEl.innerHTML = '';
    return;
  }
  const q = searchQuery.trim().toLowerCase().replace(/^#/, '');

  if (activeSearchTab === 'courses') {
    const matched = coursesCatalog.filter((c) => matchesCourseQuery(c, searchQuery));
    if (matched.length === 0) {
      searchResultsEl.innerHTML = `<p class="search-empty">${escapeHtml(t('searchCoursesEmpty'))}</p>`;
      return;
    }
    searchResultsEl.innerHTML = matched.map(renderCourseCardHtml).join('');
    return;
  }

  if (activeSearchTab === 'profiles') {
    if (searchProfilesLoading) {
      searchResultsEl.innerHTML = `<p class="search-empty">${escapeHtml(t('searchProfilesLoading'))}</p>`;
      return;
    }
    if (searchProfilesCache.length === 0) {
      searchResultsEl.innerHTML = `<p class="search-empty">${escapeHtml(t('searchProfilesEmpty'))}</p>`;
      return;
    }
    searchResultsEl.innerHTML = searchProfilesCache
      .map((p) => {
        const displayName = p.full_name || p.username || t('profileDefaultName');
        const initials = computeInitials(p.full_name, p.username, '');
        const avatarInner = p.avatar_url
          ? `<img src="${escapeHtml(p.avatar_url)}" alt="" />`
          : escapeHtml(initials);
        const handleHtml = p.username
          ? `<span class="search-profile-handle">@${escapeHtml(p.username)}</span>`
          : '';
        return `
          <button
            type="button"
            class="search-profile-card"
            data-open-profile="${escapeHtml(p.id)}"
          >
            <span class="search-profile-avatar">${avatarInner}</span>
            <span class="search-profile-info">
              <span class="search-profile-name">${escapeHtml(displayName)}</span>
              ${handleHtml}
            </span>
          </button>
        `;
      })
      .join('');
    return;
  }

  if (activeSearchTab === 'hashtags') {
    const hashtags = getHashtagsFromShorts().filter((h) =>
      matchesHashtagQuery(h.name, searchQuery)
    );
    if (hashtags.length === 0) {
      searchResultsEl.innerHTML = `<p class="search-empty">${escapeHtml(t('searchHashtagsEmpty'))}</p>`;
      return;
    }
    searchResultsEl.innerHTML = `
      <div class="search-domain-grid">
        ${hashtags
          .map(
            (h) => `
              <button
                type="button"
                class="search-domain-card"
                data-select-hashtag="${escapeHtml(h.name)}"
              >
                <span class="search-domain-name">${escapeHtml(h.name)}</span>
                <span class="search-domain-count">${h.count} ${escapeHtml(h.count === 1 ? t('demoSingle') : t('demoPlural'))}</span>
              </button>
            `
          )
          .join('')}
      </div>
    `;
  }
}

function setActiveFeedTab(tab) {
  if (isMobileWebsite() && tab !== 'feed') {
    activeFeedTab = 'feed';
    tab = 'feed';
  }
  if (tab !== 'search' && tab !== 'edit-profile' && tab !== 'course-detail') {
    lastNonSearchTab = tab;
  }
  activeFeedTab = tab;
  if (feedEl) feedEl.hidden = tab !== 'feed';
  if (searchPanel) searchPanel.hidden = tab !== 'search';
  if (profilePanel) profilePanel.hidden = tab !== 'profile';
  if (editProfilePanel) editProfilePanel.hidden = tab !== 'edit-profile';
  if (messagesPanel) messagesPanel.hidden = tab !== 'messages';
  if (notificationsPanel) notificationsPanel.hidden = tab !== 'notifications';
  if (coursesPanel) coursesPanel.hidden = tab !== 'courses';
  if (savedPanel) savedPanel.hidden = tab !== 'saved';
  if (courseDetailPanel) courseDetailPanel.hidden = tab !== 'course-detail';
  if (settingsPanel) settingsPanel.hidden = tab !== 'settings';
  if (tab !== 'feed') {
    hideFeedRefreshIndicator();
    closeCommentsModal(true);
    closeDescriptionModal(true);
  }
  syncFeedVideoPlayback();
  if (tab !== 'search') {
    closeMobileSearch(false);
  }
  if (tab === 'search') {
    setActiveSearchTab(activeSearchTab);
  }
  if (tab === 'courses') {
    renderSubscribedCourses();
  }
  if (tab === 'saved') {
    renderProfileSavedShorts();
  }
  if (tab === 'course-detail') {
    renderCourseDetail();
  }
  if (tab === 'profile') {
    renderUserProfile();
    setActiveProfileSection(activeProfileSection);
  }
  updateFeedHashtagFilterUI();
  const highlightedTab =
    tab === 'edit-profile'
      ? 'profile'
      : tab === 'course-detail'
        ? 'courses'
        : tab;
  document.querySelectorAll('[data-feed-tab]').forEach((btn) => {
    const isActive = btn.dataset.feedTab === highlightedTab;
    btn.classList.toggle('active', isActive);
    if (isActive) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });
  closeAppSidebar();
}

function clearFeedSearch() {
  searchQuery = '';
  searchSubmitted = false;
  closeSearchSuggestionsTray();
  clearTimeout(searchProfilesTimer);
  searchProfilesToken++;
  searchProfilesCache = [];
  searchProfilesLastQuery = '';
  searchProfilesLoading = false;
  if (feedSearchInput) feedSearchInput.value = '';
  if (feedSearchClear) feedSearchClear.hidden = true;
  if (activeFeedTab === 'search') {
    setActiveFeedTab(lastNonSearchTab || 'feed');
  }
  renderFeed();
  if (feedEl) feedEl.scrollTop = 0;
}

function openMobileSearch() {
  closeAppSidebar();
  if (feedTopbar) feedTopbar.classList.add('search-open');
  if (feedSearchInput) {
    feedSearchInput.focus();
  }
  if (hasSearchInput(searchQuery) && !searchSubmitted) {
    openSearchSuggestionsTray();
  }
}

function closeMobileSearch(shouldExitSearch = true) {
  closeSearchSuggestionsTray();
  if (feedTopbar) feedTopbar.classList.remove('search-open');
  if (feedSearchInput && document.activeElement === feedSearchInput) {
    feedSearchInput.blur();
  }
  if (shouldExitSearch) {
    searchQuery = '';
    searchSubmitted = false;
    clearTimeout(searchProfilesTimer);
    searchProfilesToken++;
    searchProfilesCache = [];
    searchProfilesLastQuery = '';
    searchProfilesLoading = false;
    if (feedSearchInput) feedSearchInput.value = '';
    if (feedSearchClear) feedSearchClear.hidden = true;
    renderFeed();
    if (activeFeedTab === 'search') {
      setActiveFeedTab(lastNonSearchTab || 'feed');
    }
  }
}

function updateUserUI(user) {
  currentUser = user;
  if (signoutBtn) signoutBtn.hidden = !user;
  if (mobileSignoutBtn) mobileSignoutBtn.hidden = !user;
  renderUserProfile();
}

function hasOAuthCallbackParams() {
  const search = new URLSearchParams(window.location.search);
  const hash = window.location.hash || '';
  return (
    search.has('code') ||
    search.has('error') ||
    search.has('error_description') ||
    hash.includes('access_token=') ||
    hash.includes('error=') ||
    hash.includes('error_description=')
  );
}

function getOAuthCallbackError() {
  const search = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams((window.location.hash || '').replace(/^#/, ''));
  return (
    search.get('error_description') ||
    search.get('error') ||
    hash.get('error_description') ||
    hash.get('error') ||
    null
  );
}

function isPasswordRecoveryCallback() {
  const search = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams((window.location.hash || '').replace(/^#/, ''));
  return search.get('type') === 'recovery' || hash.get('type') === 'recovery';
}

// Initial language + route setup (preserve URL params until Supabase parses any OAuth callback)
const initialRequestedView = getViewFromPath();
const initialOAuthCallback = hasOAuthCallbackParams();
const initialOAuthError = getOAuthCallbackError();
const initialRecoveryCallback = isPasswordRecoveryCallback();
if (initialRecoveryCallback) {
  isPasswordRecoveryMode = true;
}

if (!initialOAuthCallback) {
  showView('landing', false);
} else {
  landingView.hidden = false;
  feedView.hidden = true;
  document.body.className = 'landing-page';
}
applyLanguage(currentLang, false);

// Load Supabase data & session
if (sb) {
  loadShortsFromSupabase();

  sb.auth.getSession().then(({ data }) => {
    const user = data && data.session ? data.session.user : null;
    updateUserUI(user);
    if (isPasswordRecoveryMode) {
      showView('landing', false);
      openAuthModal('reset');
      return;
    }
    if (user) {
      loadUserInteractions(user.id);
      loadUserProfile(user);
      if (initialRequestedView === 'feed' || initialOAuthCallback) {
        closeAuthModal();
        showView('feed', false);
      }
    } else if (initialOAuthError) {
      showView('landing', false);
      openAuthModal('signin');
      showAuthMsg(initialOAuthError);
    } else if (initialRequestedView === 'feed' || initialOAuthCallback) {
      showView('landing', false);
    }
  });

  sb.auth.onAuthStateChange((event, session) => {
    const user = session ? session.user : null;
    updateUserUI(user);
    setTimeout(() => {
      loadUserInteractions(user ? user.id : null);
      loadUserProfile(user);
    }, 0);
    if (event === 'PASSWORD_RECOVERY') {
      isPasswordRecoveryMode = true;
      showView('landing', false);
      openAuthModal('reset');
      return;
    }
    if (user && !isPasswordRecoveryMode && (event === 'SIGNED_IN' || !authModal.hidden)) {
      closeAuthModal();
      showView('feed', false);
    } else if (!user && !feedView.hidden) {
      showView('landing', false);
    }
  });
}

// Smooth section scrolling without putting #about / #download / #top in the URL
document.querySelectorAll('[data-scroll-target]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    closeMobileMenu();
    const id = link.dataset.scrollTarget;
    if (id === 'top') {
      if (currentUser) {
        showView('feed', true);
        return;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
    updateUrl('landing', false);
  });
});

// Auth modal triggers
document.querySelectorAll('[data-auth-open]').forEach((btn) => {
  btn.addEventListener('click', () => openAuthModal(btn.dataset.authOpen));
});

document.querySelectorAll('[data-auth-close]').forEach((btn) => {
  btn.addEventListener('click', closeAuthModal);
});

authModal.addEventListener('click', (e) => {
  if (e.target === authModal) closeAuthModal();
});

authSwitch.addEventListener('click', () => {
  if (authMode === 'forgot' || authMode === 'reset') {
    isPasswordRecoveryMode = false;
    setAuthModalMode('signin');
    authEmail.focus();
    return;
  }
  setAuthModalMode(authMode === 'signup' ? 'signin' : 'signup');
});

if (authForgot) {
  authForgot.addEventListener('click', () => {
    setAuthModalMode('forgot');
    authEmail.focus();
  });
}

const oauthButtons = document.querySelectorAll('[data-oauth-provider]');
oauthButtons.forEach((btn) => {
  btn.addEventListener('click', async () => {
    if (!sb) {
      showAuthMsg(t('configMissing'));
      return;
    }

    const provider = btn.dataset.oauthProvider;
    authMessage.hidden = true;
    oauthButtons.forEach((b) => {
      b.disabled = true;
    });
    authSubmit.disabled = true;

    try {
      const redirectTo =
        window.location.protocol === 'file:'
          ? undefined
          : `${window.location.origin}/feed`;
      const { error } = await sb.auth.signInWithOAuth({
        provider,
        options: redirectTo ? { redirectTo } : undefined,
      });
      if (error) {
        showAuthMsg(error.message);
        oauthButtons.forEach((b) => {
          b.disabled = false;
        });
        authSubmit.disabled = false;
      }
    } catch (err) {
      showAuthMsg((err && err.message) || 'Authentication failed.');
      oauthButtons.forEach((b) => {
        b.disabled = false;
      });
      authSubmit.disabled = false;
    }
  });
});

async function resolveEmailForSignInWeb(identifier) {
  const trimmed = identifier.trim();
  if (!trimmed) return { email: null };
  if (trimmed.includes('@')) return { email: trimmed };
  if (!sb) return { email: null, error: 'CONFIG_MISSING' };
  const { data, error } = await sb.rpc('resolve_login_email', {
    identifier: trimmed,
  });
  if (error) return { email: null, error: error.message };
  return { email: typeof data === 'string' && data.length > 0 ? data : null };
}

async function isEmailRegisteredWeb(email) {
  if (!sb) return { registered: false };
  const { data, error } = await sb.rpc('is_email_registered', {
    candidate: email.trim(),
  });
  if (error) return { registered: false, error: error.message };
  return { registered: Boolean(data) };
}

authForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const identifier = authEmail.value.trim();

  if (authMode === 'signup') {
    if (!EMAIL_REGEX.test(identifier)) {
      showAuthMsg(t('invalidEmail'));
      return;
    }
    if (sb) {
      authSubmit.disabled = true;
      authMessage.hidden = true;
      try {
        const res = await isEmailRegisteredWeb(identifier);
        if (res.registered) {
          showAuthMsg(t('emailAlreadyRegistered'));
          return;
        }
      } finally {
        authSubmit.disabled = false;
      }
    }
    openCompleteSignupPage(identifier);
    return;
  }

  if (!sb) {
    showAuthMsg(t('configMissing'));
    return;
  }

  if (authMode === 'forgot') {
    if (!identifier) {
      showAuthMsg(t('invalidEmail'));
      return;
    }
    authSubmit.disabled = true;
    authMessage.hidden = true;
    try {
      const resolved = await resolveEmailForSignInWeb(identifier);
      if (!resolved.email || !EMAIL_REGEX.test(resolved.email)) {
        showAuthMsg(identifier.includes('@') ? t('invalidEmail') : t('resetAccountNotFound'));
        return;
      }
      const regCheck = await isEmailRegisteredWeb(resolved.email);
      if (regCheck.error) {
        showAuthMsg(regCheck.error);
        return;
      }
      if (!regCheck.registered) {
        showAuthMsg(t('resetAccountNotFound'));
        return;
      }
      const redirectTo =
        window.location.protocol === 'file:' ? undefined : `${window.location.origin}/`;
      const { error } = await sb.auth.resetPasswordForEmail(
        resolved.email,
        redirectTo ? { redirectTo } : undefined
      );
      if (error) {
        showAuthMsg(error.message);
      } else {
        showAuthMsg(t('resetEmailSent'), true);
      }
    } finally {
      authSubmit.disabled = false;
    }
    return;
  }

  if (authMode === 'reset') {
    const newPassword = authPassword.value;
    const confirmNewPassword = authConfirmPassword ? authConfirmPassword.value : '';
    if (newPassword.length < 6) {
      showAuthMsg(t('passwordTooShort'));
      return;
    }
    if (newPassword !== confirmNewPassword) {
      showAuthMsg(t('passwordsMismatch'));
      return;
    }
    authSubmit.disabled = true;
    authMessage.hidden = true;
    try {
      const { error } = await sb.auth.updateUser({ password: newPassword });
      if (error) {
        showAuthMsg(error.message);
      } else {
        isPasswordRecoveryMode = false;
        showAuthMsg(t('passwordUpdated'), true);
        setTimeout(() => {
          closeAuthModal();
          showView('feed', true);
        }, 700);
      }
    } finally {
      authSubmit.disabled = false;
    }
    return;
  }

  const password = authPassword.value;
  authSubmit.disabled = true;
  authMessage.hidden = true;

  try {
    const resolved = await resolveEmailForSignInWeb(identifier);
    if (!resolved.email) {
      showAuthMsg(t('invalidLogin'));
      return;
    }

    const { error } = await sb.auth.signInWithPassword({
      email: resolved.email,
      password,
    });
    if (error) {
      showAuthMsg(error.message);
    } else {
      closeAuthModal();
      showView('feed', true);
    }
  } finally {
    authSubmit.disabled = false;
  }
});

document.querySelectorAll('[data-signup-back]').forEach((btn) => {
  btn.addEventListener('click', () => {
    showView('landing', false);
    authEmail.value = pendingSignupEmail;
    openAuthModal('signup');
  });
});

if (signupGotoSigninBtn) {
  signupGotoSigninBtn.addEventListener('click', () => {
    showView('landing', false);
    authEmail.value = pendingSignupEmail;
    openAuthModal('signin');
  });
}

if (signupUsernameInput) {
  signupUsernameInput.addEventListener('input', () => {
    clearTimeout(usernameCheckTimer);
    const trimmed = signupUsernameInput.value.trim();
    if (!trimmed) {
      usernameCheckState = 'idle';
      renderUsernameStatus();
      return;
    }
    if (!USERNAME_REGEX.test(trimmed)) {
      usernameCheckState = 'invalid';
      renderUsernameStatus();
      return;
    }

    usernameCheckState = 'checking';
    renderUsernameStatus();
    const myToken = ++usernameCheckToken;

    usernameCheckTimer = setTimeout(async () => {
      const res = await checkUsernameAvailabilityWeb(trimmed);
      if (myToken !== usernameCheckToken) return;
      if (res.available === true) {
        usernameCheckState = 'available';
      } else if (res.available === false) {
        usernameCheckState = 'taken';
      } else {
        usernameCheckState = 'error';
      }
      renderUsernameStatus();
    }, 400);
  });
}

if (signupPasswordInput && signupConfirmPasswordInput) {
  signupPasswordInput.addEventListener('input', updatePasswordMismatchUI);
  signupConfirmPasswordInput.addEventListener('input', updatePasswordMismatchUI);
}

if (signupDetailsForm) {
  signupDetailsForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (signupMessage) signupMessage.hidden = true;
    if (signupGotoSigninBtn) signupGotoSigninBtn.hidden = true;

    if (!sb) {
      showSignupMsg(t('configMissing'));
      return;
    }

    const email = pendingSignupEmail.trim();
    const username = signupUsernameInput.value.trim();
    const fullName = signupNameInput.value.trim();
    const dob = signupDobInput.value.trim();
    const password = signupPasswordInput.value;
    const confirmPassword = signupConfirmPasswordInput.value;

    if (!USERNAME_REGEX.test(username)) {
      usernameCheckState = 'invalid';
      renderUsernameStatus();
      showSignupMsg(t('usernameInvalid'));
      return;
    }

    if (!fullName) {
      showSignupMsg(t('nameRequired'));
      return;
    }

    const todayIso = new Date().toISOString().split('T')[0];
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dob) || dob < '1900-01-01' || dob > todayIso) {
      showSignupMsg(t('dobInvalid'));
      return;
    }

    if (password.length < 6) {
      showSignupMsg(t('passwordTooShort'));
      return;
    }

    if (password !== confirmPassword) {
      updatePasswordMismatchUI();
      showSignupMsg(t('passwordsMismatch'));
      return;
    }

    signupSubmitBtn.disabled = true;
    try {
      const check = await checkUsernameAvailabilityWeb(username);
      if (check.available === false) {
        usernameCheckState = 'taken';
        renderUsernameStatus();
        showSignupMsg(t('usernameTaken'));
        return;
      }
      if (check.available === null) {
        usernameCheckState = 'error';
        renderUsernameStatus();
        showSignupMsg(t('usernameCheckFailed'));
        return;
      }
      usernameCheckState = 'available';
      renderUsernameStatus();

      const { data, error } = await sb.auth.signUp({
        email,
        password,
        options: {
          data: {
            username,
            full_name: fullName,
            date_of_birth: dob,
          },
        },
      });

      if (error) {
        const msg = error.message || '';
        const lowerMsg = msg.toLowerCase();
        if (
          error.code === 'user_already_exists' ||
          lowerMsg.includes('already registered') ||
          lowerMsg.includes('already exists')
        ) {
          showSignupMsg(t('emailAlreadyRegistered'));
          if (signupGotoSigninBtn) signupGotoSigninBtn.hidden = false;
        } else if (lowerMsg.includes('username') || lowerMsg.includes('unique')) {
          usernameCheckState = 'taken';
          renderUsernameStatus();
          showSignupMsg(t('usernameTaken'));
        } else {
          showSignupMsg(msg);
        }
      } else if (
        !data.session &&
        data.user &&
        Array.isArray(data.user.identities) &&
        data.user.identities.length === 0
      ) {
        showSignupMsg(t('emailAlreadyRegistered'));
        if (signupGotoSigninBtn) signupGotoSigninBtn.hidden = false;
      } else if (data.session) {
        showView('feed', true);
      } else {
        showSignupMsg(t('signupConfirm'), true);
        if (signupGotoSigninBtn) signupGotoSigninBtn.hidden = false;
      }
    } finally {
      signupSubmitBtn.disabled = false;
    }
  });
}

async function performSignOut() {
  closeSignOutConfirmModal();
  closeAppSidebar();
  activeFeedTab = 'feed';
  currentProfile = null;
  if (sb) await sb.auth.signOut();
  updateUserUI(null);
  showView('landing', true);
}

if (signoutBtn) {
  signoutBtn.addEventListener('click', openSignOutConfirmModal);
}
if (mobileSignoutBtn) {
  mobileSignoutBtn.addEventListener('click', openSignOutConfirmModal);
}

document.querySelectorAll('[data-settings-signout]').forEach((btn) => {
  btn.addEventListener('click', openSignOutConfirmModal);
});

if (signoutConfirmModal) {
  signoutConfirmModal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-signout-confirm]')) {
      closeSignOutConfirmModal();
    }
  });
}

if (signoutConfirmYesBtn) {
  signoutConfirmYesBtn.addEventListener('click', performSignOut);
}

document.querySelectorAll('[data-open-edit-profile]').forEach((btn) => {
  btn.addEventListener('click', openProfileEditor);
});

if (profileEditBtn) {
  profileEditBtn.addEventListener('click', openProfileEditor);
}

if (profileEditBackBtn) {
  profileEditBackBtn.addEventListener('click', closeProfileEditor);
}

if (profileEditCancelBtn) {
  profileEditCancelBtn.addEventListener('click', closeProfileEditor);
}

if (editProfileNameInput) {
  editProfileNameInput.addEventListener('input', updateProfileEditSaveState);
}
if (editProfileBioInput) {
  editProfileBioInput.addEventListener('input', updateProfileEditSaveState);
}

if (profileEditForm) {
  profileEditForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!sb || !currentUser) return;
    if (profileEditMessage) profileEditMessage.hidden = true;

    const meta = (currentUser && currentUser.user_metadata) || {};
    const lockedUsername =
      (currentProfile && currentProfile.username) || meta.username || null;
    const lockedDob =
      (currentProfile && currentProfile.date_of_birth) || meta.date_of_birth || null;
    const fullName = editProfileNameInput ? editProfileNameInput.value.trim() : '';
    const bio = editProfileBioInput ? editProfileBioInput.value.trim() : '';

    if (fullName === profileEditInitialName && bio === profileEditInitialBio) {
      updateProfileEditSaveState();
      return;
    }

    if (!fullName) {
      showProfileEditMsg(t('nameRequired'));
      return;
    }

    if (profileEditSaveBtn) profileEditSaveBtn.disabled = true;
    try {
      const payload = {
        id: currentUser.id,
        email: currentUser.email || null,
        username: lockedUsername,
        full_name: fullName,
        bio: bio || null,
        date_of_birth: lockedDob,
        avatar_url: (currentProfile && currentProfile.avatar_url) || null,
        avatar_original_url: (currentProfile && currentProfile.avatar_original_url) || null,
        avatar_crop: (currentProfile && currentProfile.avatar_crop) || null,
      };

      const { error: dbErr } = await sb
        .from('profiles')
        .upsert(payload, { onConflict: 'id' });
      if (dbErr) {
        showProfileEditMsg(dbErr.message || '');
        return;
      }

      const { data: authData } = await sb.auth.updateUser({
        data: {
          full_name: fullName,
          bio: bio || null,
        },
      });
      if (authData && authData.user) {
        currentUser = authData.user;
      }

      currentProfile = payload;
      profileEditInitialName = fullName;
      profileEditInitialBio = bio;
      renderUserProfile();
      closeProfileEditor();
    } finally {
      updateProfileEditSaveState();
    }
  });
}

document.querySelectorAll('[data-profile-section]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setActiveProfileSection(btn.dataset.profileSection);
  });
});

document.querySelectorAll('[data-create-action]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.createAction;
    const wrap = btn.closest('.create-square-wrap');
    const feedback = wrap ? wrap.querySelector('.create-feedback') : null;
    if (!feedback) return;
    feedback.textContent =
      action === 'short' ? t('postShortComingSoon') : t('addCourseComingSoon');
    feedback.hidden = false;
  });
});

// ================= PROFILE PICTURE MENU & RESIZE / CROP MODAL =================
let cropState = {
  naturalWidth: 0,
  naturalHeight: 0,
  baseWidth: 232,
  baseHeight: 232,
  zoom: 1,
  offsetX: 0,
  offsetY: 0,
  dragging: false,
  startX: 0,
  startY: 0,
  startOffsetX: 0,
  startOffsetY: 0,
  objectUrl: null,
  isNewPhoto: false,
};

function closeAvatarMenu() {
  if (avatarMenu) avatarMenu.hidden = true;
  if (profileAvatarEditBtn) profileAvatarEditBtn.setAttribute('aria-expanded', 'false');
}

function showProfileAvatarStatus(text, isError = false) {
  if (!profileAvatarStatus) return;
  profileAvatarStatus.textContent = text;
  profileAvatarStatus.className = isError
    ? 'profile-avatar-status error'
    : 'profile-avatar-status';
  profileAvatarStatus.hidden = false;
  setTimeout(() => {
    if (profileAvatarStatus && profileAvatarStatus.textContent === text) {
      profileAvatarStatus.hidden = true;
    }
  }, 3000);
}

function getCurrentAvatarUrlWeb() {
  const meta = (currentUser && currentUser.user_metadata) || {};
  return (currentProfile && currentProfile.avatar_url) || meta.avatar_url || meta.picture || '';
}

function getOriginalAvatarUrlWeb() {
  const meta = (currentUser && currentUser.user_metadata) || {};
  return (
    (currentProfile && currentProfile.avatar_original_url) ||
    meta.avatar_original_url ||
    getCurrentAvatarUrlWeb()
  );
}

function getSavedAvatarCropWeb() {
  const meta = (currentUser && currentUser.user_metadata) || {};
  const raw = (currentProfile && currentProfile.avatar_crop) || meta.avatar_crop || null;
  if (!raw || typeof raw !== 'object') return null;
  const z = Number(raw.zoom);
  const ox = Number(raw.offsetXRatio);
  const oy = Number(raw.offsetYRatio);
  if (!Number.isFinite(z) || !Number.isFinite(ox) || !Number.isFinite(oy)) return null;
  return {
    zoom: Math.max(1, Math.min(3, z)),
    offsetXRatio: ox,
    offsetYRatio: oy,
  };
}

function clampCropOffsets() {
  const stageSize = avatarCropStage ? avatarCropStage.clientWidth || 232 : 232;
  const scaledW = cropState.baseWidth * cropState.zoom;
  const scaledH = cropState.baseHeight * cropState.zoom;
  const maxX = Math.max(0, (scaledW - stageSize) / 2);
  const maxY = Math.max(0, (scaledH - stageSize) / 2);
  cropState.offsetX = Math.max(-maxX, Math.min(maxX, cropState.offsetX));
  cropState.offsetY = Math.max(-maxY, Math.min(maxY, cropState.offsetY));
}

function applyCropTransform() {
  if (!avatarCropImg) return;
  clampCropOffsets();
  avatarCropImg.style.width = `${cropState.baseWidth}px`;
  avatarCropImg.style.height = `${cropState.baseHeight}px`;
  avatarCropImg.style.transform = `translate(calc(-50% + ${cropState.offsetX}px), calc(-50% + ${cropState.offsetY}px)) scale(${cropState.zoom})`;
}

function closeAvatarResizeModal() {
  if (avatarResizeModal) avatarResizeModal.hidden = true;
  if (avatarCropMessage) avatarCropMessage.hidden = true;
  cropState.isNewPhoto = false;
  if (cropState.objectUrl) {
    URL.revokeObjectURL(cropState.objectUrl);
    cropState.objectUrl = null;
  }
}

function openAvatarResizeModal(imageSrc, isObjectUrl = false, initialCrop = null) {
  if (!avatarResizeModal || !avatarCropImg) return;
  if (cropState.objectUrl) {
    URL.revokeObjectURL(cropState.objectUrl);
    cropState.objectUrl = null;
  }
  if (isObjectUrl) cropState.objectUrl = imageSrc;
  cropState.isNewPhoto = Boolean(isObjectUrl);
  if (avatarCropMessage) avatarCropMessage.hidden = true;

  avatarCropImg.crossOrigin = isObjectUrl ? null : 'anonymous';
  avatarCropImg.onload = () => {
    const stageSize = avatarCropStage ? avatarCropStage.clientWidth || 232 : 232;
    const nw = avatarCropImg.naturalWidth || stageSize;
    const nh = avatarCropImg.naturalHeight || stageSize;
    const coverScale = Math.max(stageSize / nw, stageSize / nh);
    cropState.naturalWidth = nw;
    cropState.naturalHeight = nh;
    cropState.baseWidth = nw * coverScale;
    cropState.baseHeight = nh * coverScale;
    const startZoom =
      initialCrop && Number.isFinite(initialCrop.zoom)
        ? Math.max(1, Math.min(3, Number(initialCrop.zoom)))
        : 1;
    cropState.zoom = startZoom;
    cropState.offsetX =
      initialCrop && Number.isFinite(initialCrop.offsetXRatio)
        ? Number(initialCrop.offsetXRatio) * stageSize
        : 0;
    cropState.offsetY =
      initialCrop && Number.isFinite(initialCrop.offsetYRatio)
        ? Number(initialCrop.offsetYRatio) * stageSize
        : 0;
    if (avatarZoomSlider) avatarZoomSlider.value = String(startZoom);
    applyCropTransform();
  };
  avatarCropImg.onerror = () => {
    closeAvatarResizeModal();
    showProfileAvatarStatus(t('avatarUploadFailed'), true);
  };
  avatarCropImg.src = imageSrc;
  avatarResizeModal.hidden = false;
}

if (profileAvatarEditBtn && avatarMenu) {
  profileAvatarEditBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = avatarMenu.hidden;
    avatarMenu.hidden = !willOpen;
    profileAvatarEditBtn.setAttribute('aria-expanded', String(willOpen));
  });
}

document.addEventListener('click', (e) => {
  if (avatarMenu && !avatarMenu.hidden && !e.target.closest('.profile-avatar-wrap')) {
    closeAvatarMenu();
  }
});

document.querySelectorAll('[data-avatar-action]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.avatarAction;
    closeAvatarMenu();
    if (action === 'resize') {
      const existingUrl = getOriginalAvatarUrlWeb();
      if (!existingUrl) {
        showProfileAvatarStatus(t('avatarNoPhotoYet'), true);
        return;
      }
      const hasOriginal = Boolean(
        (currentProfile && currentProfile.avatar_original_url) ||
          (currentUser && currentUser.user_metadata && currentUser.user_metadata.avatar_original_url)
      );
      openAvatarResizeModal(existingUrl, false, hasOriginal ? getSavedAvatarCropWeb() : null);
    } else if (action === 'camera') {
      if (avatarCameraInput) {
        avatarCameraInput.value = '';
        avatarCameraInput.click();
      }
    } else if (action === 'library') {
      if (avatarLibraryInput) {
        avatarLibraryInput.value = '';
        avatarLibraryInput.click();
      }
    }
  });
});

function handleAvatarFileSelected(input) {
  const file = input && input.files && input.files[0];
  if (!file) return;
  const objUrl = URL.createObjectURL(file);
  openAvatarResizeModal(objUrl, true);
}

if (avatarCameraInput) {
  avatarCameraInput.addEventListener('change', () => handleAvatarFileSelected(avatarCameraInput));
}

if (avatarLibraryInput) {
  avatarLibraryInput.addEventListener('change', () => handleAvatarFileSelected(avatarLibraryInput));
}

if (avatarZoomSlider) {
  avatarZoomSlider.addEventListener('input', () => {
    cropState.zoom = parseFloat(avatarZoomSlider.value) || 1;
    applyCropTransform();
  });
}

if (avatarCropStage) {
  avatarCropStage.addEventListener('pointerdown', (e) => {
    cropState.dragging = true;
    cropState.startX = e.clientX;
    cropState.startY = e.clientY;
    cropState.startOffsetX = cropState.offsetX;
    cropState.startOffsetY = cropState.offsetY;
    if (avatarCropStage.setPointerCapture) {
      avatarCropStage.setPointerCapture(e.pointerId);
    }
  });

  avatarCropStage.addEventListener('pointermove', (e) => {
    if (!cropState.dragging) return;
    cropState.offsetX = cropState.startOffsetX + (e.clientX - cropState.startX);
    cropState.offsetY = cropState.startOffsetY + (e.clientY - cropState.startY);
    applyCropTransform();
  });

  const endDrag = () => {
    cropState.dragging = false;
  };
  avatarCropStage.addEventListener('pointerup', endDrag);
  avatarCropStage.addEventListener('pointercancel', endDrag);
}

if (avatarCropCloseBtn) avatarCropCloseBtn.addEventListener('click', closeAvatarResizeModal);
if (avatarCropCancelBtn) avatarCropCancelBtn.addEventListener('click', closeAvatarResizeModal);
if (avatarResizeModal) {
  avatarResizeModal.addEventListener('click', (e) => {
    if (e.target === avatarResizeModal) closeAvatarResizeModal();
  });
}

if (avatarCropSaveBtn) {
  avatarCropSaveBtn.addEventListener('click', async () => {
    if (!sb || !currentUser || !avatarCropImg) return;
    avatarCropSaveBtn.disabled = true;
    if (avatarCropMessage) avatarCropMessage.hidden = true;

    try {
      const outputSize = 512;
      const stageSize = avatarCropStage ? avatarCropStage.clientWidth || 232 : 232;
      const canvas = document.createElement('canvas');
      canvas.width = outputSize;
      canvas.height = outputSize;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');

      const scaledW = cropState.baseWidth * cropState.zoom;
      const scaledH = cropState.baseHeight * cropState.zoom;
      const drawX = (stageSize - scaledW) / 2 + cropState.offsetX;
      const drawY = (stageSize - scaledH) / 2 + cropState.offsetY;
      const ratio = outputSize / stageSize;

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, outputSize, outputSize);
      ctx.drawImage(
        avatarCropImg,
        drawX * ratio,
        drawY * ratio,
        scaledW * ratio,
        scaledH * ratio
      );

      const blob = await new Promise((resolve) =>
        canvas.toBlob(resolve, 'image/jpeg', 0.9)
      );
      if (!blob) throw new Error(t('avatarUploadFailed'));

      const filePath = `${currentUser.id}/avatar.jpg`;
      const { error: uploadErr } = await sb.storage
        .from('avatars')
        .upload(filePath, blob, { upsert: true, contentType: 'image/jpeg' });
      if (uploadErr) throw uploadErr;

      const nowTs = Date.now();
      const { data: urlData } = sb.storage.from('avatars').getPublicUrl(filePath);
      const freshUrl = `${urlData.publicUrl}?t=${nowTs}`;

      const meta = (currentUser && currentUser.user_metadata) || {};
      let originalAvatarUrl =
        (currentProfile && currentProfile.avatar_original_url) ||
        meta.avatar_original_url ||
        null;

      if (cropState.isNewPhoto) {
        const nw = cropState.naturalWidth || avatarCropImg.naturalWidth || outputSize;
        const nh = cropState.naturalHeight || avatarCropImg.naturalHeight || outputSize;
        const maxDim = 1600;
        const scale = Math.min(1, maxDim / Math.max(nw, nh));
        const origW = Math.max(1, Math.round(nw * scale));
        const origH = Math.max(1, Math.round(nh * scale));
        const origCanvas = document.createElement('canvas');
        origCanvas.width = origW;
        origCanvas.height = origH;
        const origCtx = origCanvas.getContext('2d');
        if (origCtx) {
          origCtx.drawImage(avatarCropImg, 0, 0, origW, origH);
          const origBlob = await new Promise((resolve) =>
            origCanvas.toBlob(resolve, 'image/jpeg', 0.9)
          );
          if (origBlob) {
            const origPath = `${currentUser.id}/avatar-original.jpg`;
            const { error: origErr } = await sb.storage
              .from('avatars')
              .upload(origPath, origBlob, { upsert: true, contentType: 'image/jpeg' });
            if (!origErr) {
              const { data: origUrlData } = sb.storage.from('avatars').getPublicUrl(origPath);
              originalAvatarUrl = `${origUrlData.publicUrl}?t=${nowTs}`;
            }
          }
        }
      }

      const nextCrop = {
        zoom: Number(cropState.zoom.toFixed(4)),
        offsetXRatio: Number((cropState.offsetX / stageSize).toFixed(5)),
        offsetYRatio: Number((cropState.offsetY / stageSize).toFixed(5)),
      };

      const nextProfile = {
        id: currentUser.id,
        email: currentUser.email || null,
        username: (currentProfile && currentProfile.username) || meta.username || null,
        full_name: (currentProfile && currentProfile.full_name) || meta.full_name || meta.name || null,
        bio: (currentProfile && currentProfile.bio) || meta.bio || null,
        date_of_birth: (currentProfile && currentProfile.date_of_birth) || meta.date_of_birth || null,
        avatar_url: freshUrl,
        avatar_original_url: originalAvatarUrl,
        avatar_crop: nextCrop,
      };

      const { error: dbErr } = await sb
        .from('profiles')
        .upsert(nextProfile, { onConflict: 'id' });
      if (dbErr) throw dbErr;

      const { data: authData } = await sb.auth.updateUser({
        data: {
          avatar_url: freshUrl,
          avatar_original_url: originalAvatarUrl,
          avatar_crop: nextCrop,
        },
      });
      if (authData && authData.user) {
        currentUser = authData.user;
      }

      currentProfile = nextProfile;
      renderUserProfile();
      closeAvatarResizeModal();
      showProfileAvatarStatus(t('avatarUpdated'), false);
    } catch (err) {
      if (avatarCropMessage) {
        avatarCropMessage.textContent = (err && err.message) || t('avatarUploadFailed');
        avatarCropMessage.hidden = false;
      }
    } finally {
      avatarCropSaveBtn.disabled = false;
    }
  });
}

function handleOpenShortTileClick(e) {
  if (e.target.closest('[data-explore-shorts]')) {
    setActiveFeedTab('feed');
    return;
  }
  const card = e.target.closest('[data-open-short]');
  if (!card) return;
  const shortId = card.dataset.openShort;
  if (activeHashtagFilters.length > 0) clearHashtagFilter();
  if (searchQuery) clearFeedSearch();
  setActiveFeedTab('feed');
  const idx = shorts.findIndex((s) => s.id === shortId);
  if (idx >= 0 && feedEl) {
    requestAnimationFrame(() => {
      feedEl.scrollTo({ top: idx * feedEl.clientHeight, behavior: 'auto' });
    });
  }
}

if (profileShortsList) {
  profileShortsList.addEventListener('click', handleOpenShortTileClick);
}

if (savedShortsListEl) {
  savedShortsListEl.addEventListener('click', handleOpenShortTileClick);
}

if (feedMenuToggle) {
  feedMenuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    if (appSidebar && appSidebar.classList.contains('open')) {
      closeAppSidebar();
    } else {
      openAppSidebar();
    }
  });
}

if (sidebarBackdrop) {
  sidebarBackdrop.addEventListener('click', closeAppSidebar);
}

if (sidebarCloseBtn) {
  sidebarCloseBtn.addEventListener('click', closeAppSidebar);
}

document.querySelectorAll('[data-feed-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.feedTab;
    navHistory = [];
    if (tab === 'profile') {
      viewedProfile = null;
    }
    if (tab === 'feed' && activeFeedTab === 'feed') {
      closeAppSidebar();
      if (activeHashtagFilters.length > 0) {
        clearHashtagFilter();
        return;
      }
      refreshFeed(true);
      return;
    }
    setActiveFeedTab(tab);
  });
});

if (profileViewBackBtn) {
  profileViewBackBtn.addEventListener('click', () => {
    goBackInApp('feed');
  });
}

if (courseDetailBackBtn) {
  courseDetailBackBtn.addEventListener('click', () => {
    goBackInApp('courses');
  });
}

if (profileCoursesList) {
  profileCoursesList.addEventListener('click', (e) => {
    const card = e.target.closest('[data-open-course]');
    if (card) {
      openCourseDetail(card.dataset.openCourse || '');
    }
  });
}

if (subscribedCoursesListEl) {
  subscribedCoursesListEl.addEventListener('click', (e) => {
    const card = e.target.closest('[data-open-course]');
    if (card) {
      openCourseDetail(card.dataset.openCourse || '');
    }
  });
}

if (courseDetailBodyEl) {
  courseDetailBodyEl.addEventListener('click', (e) => {
    const subBtn = e.target.closest('[data-toggle-subscribe]');
    if (subBtn) {
      toggleCourseSubscription(subBtn.dataset.toggleSubscribe || '');
      return;
    }
    const authorBtn = e.target.closest('[data-open-profile]');
    if (authorBtn) {
      const course = coursesCatalog.find((c) => c.id === activeCourseId);
      openProfileById(authorBtn.dataset.openProfile || '', course ? {
        id: course.author_id,
        username: course.author_username,
        full_name: course.author_full_name,
        avatar_url: course.author_avatar_url,
      } : null);
    }
  });
}

if (mobileSearchOpenBtn) {
  mobileSearchOpenBtn.addEventListener('click', openMobileSearch);
}

if (feedSearchClose) {
  feedSearchClose.addEventListener('click', () => closeMobileSearch(true));
}

if (feedSearchClear) {
  feedSearchClear.addEventListener('click', () => {
    clearFeedSearch();
    if (feedSearchInput) feedSearchInput.focus();
  });
}

if (feedSearchInput) {
  feedSearchInput.addEventListener('focus', () => {
    if (!feedView.hidden && hasSearchInput(searchQuery)) {
      searchSubmitted = false;
      openSearchSuggestionsTray();
    }
  });

  feedSearchInput.addEventListener('input', () => {
    searchQuery = feedSearchInput.value;
    searchSubmitted = false;
    if (feedSearchClear) feedSearchClear.hidden = searchQuery.length === 0;
    clearTimeout(searchProfilesTimer);
    if (!hasSearchInput(searchQuery)) {
      searchProfilesToken++;
      searchProfilesCache = [];
      searchProfilesLastQuery = '';
      searchProfilesLoading = false;
      closeSearchSuggestionsTray();
    } else {
      openSearchSuggestionsTray();
      searchProfilesTimer = setTimeout(() => {
        fetchSearchProfilesWeb(searchQuery);
      }, 220);
    }
  });

  feedSearchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitFeedSearch();
    } else if (e.key === 'Escape') {
      closeSearchSuggestionsTray();
      feedSearchInput.blur();
    }
  });
}

if (searchSuggestionsBackdrop) {
  searchSuggestionsBackdrop.addEventListener('click', () => {
    closeSearchSuggestionsTray();
    if (feedSearchInput && document.activeElement === feedSearchInput) {
      feedSearchInput.blur();
    }
  });
}

document.querySelectorAll('[data-search-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setActiveSearchTab(btn.dataset.searchTab);
  });
});

if (searchSuggestionsTray) {
  searchSuggestionsTray.addEventListener('click', (e) => {
    const profileBtn = e.target.closest('[data-suggest-profile-id]');
    if (profileBtn) {
      const id = profileBtn.dataset.suggestProfileId || '';
      const matched = searchProfilesCache.find((p) => p.id === id);
      openProfileById(id, matched || null);
      return;
    }

    const courseBtn = e.target.closest('[data-suggest-course-id]');
    if (courseBtn) {
      openCourseDetail(courseBtn.dataset.suggestCourseId || '');
      return;
    }

    const hashtagBtn = e.target.closest('[data-suggest-hashtag]');
    if (hashtagBtn) {
      applyHashtagFilter(hashtagBtn.dataset.suggestHashtag || '');
      return;
    }

    const submitBtn = e.target.closest('[data-suggest-submit]');
    if (submitBtn) {
      submitFeedSearch();
    }
  });
}

if (searchResultsEl) {
  searchResultsEl.addEventListener('click', (e) => {
    const profileCard = e.target.closest('[data-open-profile]');
    if (profileCard) {
      const id = profileCard.dataset.openProfile || '';
      const matched = searchProfilesCache.find((p) => p.id === id);
      openProfileById(id, matched || null);
      return;
    }

    const courseCard = e.target.closest('[data-open-course]');
    if (courseCard) {
      openCourseDetail(courseCard.dataset.openCourse || '');
      return;
    }

    const hashtagCard = e.target.closest('[data-select-hashtag]');
    if (hashtagCard) {
      applyHashtagFilter(hashtagCard.dataset.selectHashtag || '');
    }
  });
}

if (feedHashtagFilterEl) {
  feedHashtagFilterEl.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('[data-remove-hashtag]');
    if (removeBtn) {
      removeHashtagFilter(removeBtn.dataset.removeHashtag || '');
    }
  });
}

let downloadFeedbackTimer = null;
let downloadFeedbackHideTimer = null;

function showDownloadComingSoon() {
  if (!downloadFeedback) return;
  if (downloadFeedbackTimer) {
    clearTimeout(downloadFeedbackTimer);
    downloadFeedbackTimer = null;
  }
  if (downloadFeedbackHideTimer) {
    clearTimeout(downloadFeedbackHideTimer);
    downloadFeedbackHideTimer = null;
  }

  downloadFeedback.textContent = t('appComingSoon');
  downloadFeedback.hidden = false;
  void downloadFeedback.offsetWidth;
  downloadFeedback.classList.add('is-visible');

  downloadFeedbackTimer = setTimeout(() => {
    downloadFeedbackTimer = null;
    downloadFeedback.classList.remove('is-visible');
    downloadFeedbackHideTimer = setTimeout(() => {
      downloadFeedbackHideTimer = null;
      if (!downloadFeedback.classList.contains('is-visible')) {
        downloadFeedback.hidden = true;
      }
    }, 260);
  }, 2600);
}

function redirectToApp() {
  const ua = navigator.userAgent || '';
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isAndroid = /Android/i.test(ua);
  const fallbackStoreUrl = isIOS
    ? APP_REDIRECT_CONFIG.iosStoreUrl
    : isAndroid
      ? APP_REDIRECT_CONFIG.androidStoreUrl
      : '';

  const openFallback = () => {
    if (fallbackStoreUrl) {
      window.location.href = fallbackStoreUrl;
      return;
    }
    showView('landing', false);
    const downloadSection = document.getElementById('download');
    if (downloadSection) {
      downloadSection.scrollIntoView({ behavior: 'smooth' });
    }
    showDownloadComingSoon();
  };

  if (!APP_REDIRECT_CONFIG.deepLink) {
    openFallback();
    return;
  }

  let handled = false;
  const cleanup = () => {
    handled = true;
    clearTimeout(timer);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    window.removeEventListener('pagehide', cleanup);
  };
  const onVisibilityChange = () => {
    if (document.hidden) cleanup();
  };

  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('pagehide', cleanup);

  const timer = setTimeout(() => {
    if (!handled) {
      cleanup();
      openFallback();
    }
  }, 1000);

  window.location.href = APP_REDIRECT_CONFIG.deepLink;
}

if (openAppBtn) {
  openAppBtn.addEventListener('click', redirectToApp);
}

document.querySelectorAll('.store-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const store = btn.dataset.store;
    const storeUrl =
      store === 'ios'
        ? APP_REDIRECT_CONFIG.iosStoreUrl
        : store === 'android'
          ? APP_REDIRECT_CONFIG.androidStoreUrl
          : '';
    if (storeUrl) {
      window.location.href = storeUrl;
      return;
    }
    showDownloadComingSoon();
  });
});

if (openInAppModal) {
  openInAppModal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-open-in-app]')) {
      closeOpenInAppModal();
    }
  });
}

if (openInAppCtaBtn) {
  openInAppCtaBtn.addEventListener('click', () => {
    closeOpenInAppModal();
    redirectToApp();
  });
}

// Mobile website: allow watching/scrolling/pausing/muting shorts only; every other action prompts "Open in app"
if (feedView) {
  feedView.addEventListener(
    'click',
    (e) => {
      if (!isMobileWebsite()) return;
      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;
      if (target.closest('#open-app-btn')) return;
      if (target.closest('#mobile-signout-btn')) return;
      if (target.closest('.reel-mute-btn')) return;
      if (target.closest('[data-logo-action="feed"]')) return;
      if (
        target.closest('.reel-card') &&
        !target.closest('button, a, [data-open-desc]')
      ) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      openOpenInAppModal();
    },
    true
  );
}

function showFeedRefreshIndicator(labelKey, refreshing = false) {
  if (!feedRefreshIndicator) return;
  if (feedRefreshLabel) feedRefreshLabel.textContent = t(labelKey);
  feedRefreshIndicator.classList.toggle('is-refreshing', refreshing);
  feedRefreshIndicator.hidden = false;
}

function hideFeedRefreshIndicator() {
  if (!feedRefreshIndicator) return;
  feedRefreshIndicator.classList.remove('is-refreshing');
  feedRefreshIndicator.hidden = true;
}

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((resolve) => setTimeout(resolve, ms)),
  ]);
}

async function refreshFeed(scrollToTop = false) {
  if (isRefreshingFeed) return;
  isRefreshingFeed = true;
  lastFeedRefreshAt = Date.now();
  showFeedRefreshIndicator('refreshing', true);

  if (scrollToTop && feedEl.scrollTop > 1) {
    feedEl.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const minDelay = new Promise((resolve) => setTimeout(resolve, 420));
  try {
    await withTimeout(
      Promise.all([
        loadShortsFromSupabase(false),
        currentUser ? loadUserInteractions(currentUser.id, false) : Promise.resolve(),
        minDelay,
      ]),
      6000
    );
    renderFeed();
  } finally {
    isRefreshingFeed = false;
    isPullTracking = false;
    pullDistance = 0;
    hideFeedRefreshIndicator();
  }
}

// Pull-down (touch) and scroll-up (wheel/trackpad) refresh at the top of the feed
let pullStartY = 0;
let pullStartX = 0;
let pullDistance = 0;
let isPullTracking = false;
let isPullDragging = false;
let pullResetTimer = null;

function resetFeedPullTransform(animate = true) {
  clearTimeout(pullResetTimer);
  if (!feedEl.style.transform) return;
  if (animate) {
    feedEl.style.transition = 'transform 0.2s ease-out';
    feedEl.style.transform = 'translateY(0px)';
    pullResetTimer = setTimeout(() => {
      feedEl.style.transition = '';
      feedEl.style.transform = '';
    }, 220);
  } else {
    feedEl.style.transition = '';
    feedEl.style.transform = '';
  }
}

feedEl.addEventListener(
  'touchstart',
  (e) => {
    if (
      e.target &&
      e.target.closest &&
      (e.target.closest('#comments-modal') || e.target.closest('#description-modal'))
    ) {
      isPullTracking = false;
      isPullDragging = false;
      return;
    }
    clearTimeout(pullResetTimer);
    if (feedView.hidden || isRefreshingFeed || feedEl.scrollTop > 1 || e.touches.length !== 1) {
      isPullTracking = false;
      isPullDragging = false;
      return;
    }
    pullStartY = e.touches[0].clientY;
    pullStartX = e.touches[0].clientX;
    pullDistance = 0;
    isPullTracking = true;
    isPullDragging = false;
    feedEl.style.transition = '';
  },
  { passive: true }
);

feedEl.addEventListener(
  'touchmove',
  (e) => {
    if (!isPullTracking || isRefreshingFeed || e.touches.length !== 1) return;
    if (feedEl.scrollTop > 1) {
      isPullTracking = false;
      isPullDragging = false;
      pullDistance = 0;
      resetFeedPullTransform(false);
      hideFeedRefreshIndicator();
      return;
    }

    const dy = e.touches[0].clientY - pullStartY;
    const dx = Math.abs(e.touches[0].clientX - pullStartX);

    // If user scrolls up (to next short) or swipes horizontally, stop tracking pull-to-refresh
    if (!isPullDragging && (dy < 0 || dx > dy)) {
      isPullTracking = false;
      return;
    }

    if (dy > 8) {
      isPullDragging = true;
      if (e.cancelable) {
        e.preventDefault();
      }
      pullDistance = dy;
      const visualOffset = Math.min(dy * 0.35, 56);
      feedEl.style.transform = `translateY(${visualOffset}px)`;
      showFeedRefreshIndicator(dy >= 64 ? 'releaseToRefresh' : 'pullToRefresh', false);
    } else if (isPullDragging) {
      pullDistance = 0;
      resetFeedPullTransform(false);
      hideFeedRefreshIndicator();
    }
  },
  { passive: false }
);

function handlePullCancel() {
  isPullTracking = false;
  isPullDragging = false;
  pullDistance = 0;
  resetFeedPullTransform(true);
  if (!isRefreshingFeed) {
    hideFeedRefreshIndicator();
  }
}

function handlePullEnd() {
  if (!isPullTracking) return;
  const shouldRefresh = isPullDragging && pullDistance >= 64;
  isPullTracking = false;
  isPullDragging = false;
  pullDistance = 0;
  resetFeedPullTransform(true);
  if (shouldRefresh) {
    refreshFeed(false);
  } else if (!isRefreshingFeed) {
    hideFeedRefreshIndicator();
  }
}

feedEl.addEventListener('touchend', handlePullEnd, { passive: true });
feedEl.addEventListener('touchcancel', handlePullCancel, { passive: true });

let wheelUpAccum = 0;
let wheelResetTimer = null;

feedEl.addEventListener(
  'wheel',
  (e) => {
    if (
      e.target &&
      e.target.closest &&
      (e.target.closest('#comments-modal') || e.target.closest('#description-modal'))
    ) {
      return;
    }
    if (feedView.hidden || isRefreshingFeed) return;
    if (feedEl.scrollTop <= 1 && e.deltaY < 0) {
      if (Date.now() - lastFeedRefreshAt < 1500) return;
      wheelUpAccum += -e.deltaY;
      clearTimeout(wheelResetTimer);
      wheelResetTimer = setTimeout(() => {
        wheelUpAccum = 0;
      }, 320);
      if (wheelUpAccum >= 70) {
        wheelUpAccum = 0;
        refreshFeed();
      }
    } else {
      wheelUpAccum = 0;
    }
  },
  { passive: true }
);

// Glasses icon: refresh feed if already on feed tab, switch to feed tab if on another tab, redirect to feed if signed in
document.querySelectorAll('[data-logo-action="feed"]').forEach((btn) => {
  btn.addEventListener('click', () => {
    closeAppSidebar();
    closeMobileSearch(true);
    if (!feedView.hidden) {
      if (activeHashtagFilters.length > 0) {
        clearHashtagFilter();
      }
      if (activeFeedTab !== 'feed') {
        setActiveFeedTab('feed');
      } else {
        refreshFeed(true);
      }
    } else if (currentUser) {
      activeFeedTab = 'feed';
      showView('feed', true);
    } else {
      showView('landing', true);
    }
  });
});

// Back to landing (or feed if already signed in)
document.querySelectorAll('[data-open-landing]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (currentUser) {
      showView('feed', true);
    } else {
      showView('landing', true);
    }
  });
});

// Browser Back / Forward support
window.addEventListener('popstate', (e) => {
  const view = e.state && e.state.view ? e.state.view : getViewFromPath();
  if (view === 'feed' && !currentUser) {
    showView('landing', false);
    return;
  }
  showView(view, false);
});

// Like & Save toggles (synced to Supabase when signed in)
feedEl.addEventListener('click', (e) => {
  if (e.target.closest('#comments-modal') || e.target.closest('#description-modal')) return;
  const openDescEl = e.target.closest('[data-open-desc]');
  if (openDescEl) {
    openDescriptionModal(openDescEl.dataset.openDesc || '');
    return;
  }
  if (e.target.closest('[data-clear-search]')) {
    clearFeedSearch();
    return;
  }
  const authorBtn = e.target.closest('[data-open-short-author]');
  if (authorBtn) {
    const authorId = authorBtn.dataset.openShortAuthor || '';
    const shortId = authorBtn.dataset.shortId || '';
    const matchedShort = shorts.find((s) => s.id === shortId);
    openProfileById(
      authorId,
      matchedShort
        ? {
            id: authorId,
            username: matchedShort.author_username,
            full_name: matchedShort.author_full_name,
            avatar_url: matchedShort.author_avatar_url,
          }
        : null
    );
    return;
  }
  const courseBtn = e.target.closest('[data-open-short-course]');
  if (courseBtn) {
    openCourseDetail(courseBtn.dataset.openShortCourse || '');
    return;
  }
  const hashtagBtn = e.target.closest('[data-open-short-hashtag]');
  if (hashtagBtn) {
    applyHashtagFilter(hashtagBtn.dataset.openShortHashtag || '');
    return;
  }
  const likeBtn = e.target.closest('.like-btn');
  if (likeBtn) {
    const id = likeBtn.dataset.id;
    const shouldLike = !likedIds.has(id);
    if (shouldLike) likedIds.add(id);
    else likedIds.delete(id);

    const item = shorts.find((r) => r.id === id);
    const wasInit = initialLikedIds.has(id);
    const count = Math.max(0, (item ? item.likes : 0) + (shouldLike ? 1 : 0) - (wasInit ? 1 : 0));

    likeBtn.classList.toggle('liked', shouldLike);
    likeBtn.innerHTML = renderHeartIconSvg(shouldLike);
    const countEl = feedEl.querySelector(`[data-like-count="${CSS.escape(id)}"]`);
    if (countEl) countEl.textContent = formatLikes(count);
    updateProfileStatsUI();

    if (sb && currentUser) {
      if (shouldLike) {
        sb.from('reel_likes').upsert({ user_id: currentUser.id, reel_id: id });
      } else {
        sb.from('reel_likes').delete().eq('user_id', currentUser.id).eq('reel_id', id);
      }
    }
    return;
  }

  const commentBtn = e.target.closest('.comment-btn');
  if (commentBtn) {
    openCommentsModal(commentBtn.dataset.id || '');
    return;
  }

  const shareBtn = e.target.closest('.share-btn');
  if (shareBtn) {
    const id = shareBtn.dataset.id;
    const item = shorts.find((r) => r.id === id);
    if (item) {
      item.shares = (item.shares || 0) + 1;
      const countEl = feedEl.querySelector(`[data-share-count="${CSS.escape(id)}"]`);
      if (countEl) countEl.textContent = formatLikes(item.shares);
    }
    if (sb && currentUser) {
      sb.rpc('increment_reel_share', { target_reel_id: id });
    }
    const shareUrl = `${window.location.origin}/feed/`;
    const shareTitle = (item && item.title) || 'Didaskoo';
    if (navigator.share) {
      navigator.share({ title: shareTitle, url: shareUrl }).catch(() => {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    return;
  }

  const muteBtn = e.target.closest('.reel-mute-btn');
  if (muteBtn) {
    videosMuted = !videosMuted;
    feedEl.querySelectorAll('.reel-video').forEach((v) => {
      v.muted = videosMuted;
    });
    feedEl.querySelectorAll('.reel-mute-btn').forEach((btn) => {
      btn.innerHTML = renderMuteIconSvg(videosMuted);
      btn.setAttribute('aria-label', videosMuted ? 'Unmute video' : 'Mute video');
      btn.title = videosMuted ? 'Unmute' : 'Mute';
    });
    return;
  }

  const saveBtn = e.target.closest('.save-btn');
  if (saveBtn) {
    const id = saveBtn.dataset.id;
    const shouldSave = !savedIds.has(id);
    if (shouldSave) savedIds.add(id);
    else savedIds.delete(id);

    saveBtn.classList.toggle('saved', shouldSave);
    saveBtn.innerHTML = renderBookmarkIconSvg(shouldSave);
    saveBtn.setAttribute('aria-label', shouldSave ? t('saved') : t('save'));
    updateProfileStatsUI();

    if (sb && currentUser) {
      if (shouldSave) {
        sb.from('reel_saves').upsert({ user_id: currentUser.id, reel_id: id });
      } else {
        sb.from('reel_saves').delete().eq('user_id', currentUser.id).eq('reel_id', id);
      }
    }
    return;
  }

  const card = e.target.closest('.reel-card');
  if (card && !e.target.closest('button')) {
    const video = card.querySelector('.reel-video');
    if (video) {
      if (video.paused) {
        video.dataset.userPaused = '0';
        video.muted = videosMuted;
        video.play().catch(() => {});
        card.classList.remove('is-paused');
      } else {
        video.dataset.userPaused = '1';
        video.pause();
        card.classList.add('is-paused');
      }
    }
  }
});

feedEl.addEventListener('dblclick', (e) => {
  if (isMobileWebsite()) {
    e.preventDefault();
    openOpenInAppModal();
    return;
  }
  if (e.target.closest('#comments-modal') || e.target.closest('#description-modal')) return;
  const card = e.target.closest('.reel-card');
  if (!card || e.target.closest('button') || e.target.closest('[data-open-desc]')) return;

  const video = card.querySelector('.reel-video');
  if (video && video.paused) {
    video.dataset.userPaused = '0';
    video.play().catch(() => {});
    card.classList.remove('is-paused');
  }

  const likeBtn = card.querySelector('.like-btn');
  if (likeBtn && !likeBtn.classList.contains('liked')) {
    likeBtn.click();
  }

  const heart = document.createElement('div');
  heart.className = 'heart-pop';
  heart.textContent = '♥';
  heart.style.color = '#FE258E';
  card.appendChild(heart);
  setTimeout(() => heart.remove(), 700);
});

if (descriptionModal) {
  descriptionModal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-description]')) {
      closeDescriptionModal();
      return;
    }
    const courseBtn = e.target.closest('[data-desc-course]');
    if (courseBtn) {
      const courseId = courseBtn.dataset.descCourse || '';
      closeDescriptionModal(true);
      if (courseId) openCourseDetail(courseId);
    }
  });
}

if (commentsModal) {
  commentsModal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-comments]')) {
      closeCommentsModal();
      return;
    }
    const delBtn = e.target.closest('[data-delete-comment]');
    if (delBtn) {
      deleteReelCommentWeb(delBtn.dataset.deleteComment || '');
      return;
    }
    const authorBtn = e.target.closest('[data-comment-author]');
    if (authorBtn) {
      const uid = authorBtn.dataset.commentAuthor || '';
      const cid = authorBtn.dataset.commentId || '';
      const matched = commentsItems.find((c) => c.id === cid);
      closeCommentsModal();
      openProfileById(
        uid,
        matched
          ? {
              id: uid,
              username: matched.author_username,
              full_name: matched.author_full_name,
              avatar_url: matched.author_avatar_url,
            }
          : null
      );
    }
  });
}

if (commentsInput && commentsSubmitBtn) {
  commentsInput.addEventListener('input', () => {
    commentsSubmitBtn.disabled = commentsSending || commentsInput.value.trim().length === 0;
  });
}

if (commentsForm) {
  commentsForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!sb || !currentUser || !activeCommentsReelId || commentsSending || !commentsInput) return;
    const text = commentsInput.value.trim();
    if (!text) return;
    const reelId = activeCommentsReelId;
    commentsSending = true;
    if (commentsSubmitBtn) commentsSubmitBtn.disabled = true;
    try {
      const { error } = await sb.from('reel_comments').insert({
        reel_id: reelId,
        user_id: currentUser.id,
        body: text,
      });
      if (!error) {
        commentsInput.value = '';
        await loadReelCommentsWeb(reelId);
      }
    } finally {
      commentsSending = false;
      if (commentsSubmitBtn) {
        commentsSubmitBtn.disabled = !commentsInput || commentsInput.value.trim().length === 0;
      }
    }
  });
}

// Keyboard ArrowUp / ArrowDown navigation (only active in Feed view)
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMobileMenu();
    closeAppSidebar();
    closeAvatarMenu();
    closeCommentsModal();
    closeDescriptionModal();
    closeOpenInAppModal();
    closeSignOutConfirmModal();
    if (avatarResizeModal && !avatarResizeModal.hidden) {
      closeAvatarResizeModal();
      return;
    }
    closeMobileSearch(true);
    closeLangMenus();
    if (!authModal.hidden) {
      closeAuthModal();
      return;
    }
  }
  if (feedView.hidden || activeFeedTab !== 'feed' || activeCommentsReelId || activeDescriptionReelId) return;
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  e.preventDefault();
  const h = feedEl.clientHeight;
  const current = Math.round(feedEl.scrollTop / h);
  const next = e.key === 'ArrowDown' ? current + 1 : current - 1;
  feedEl.scrollTo({ top: Math.max(0, next) * h, behavior: 'smooth' });
});
