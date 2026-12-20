/* Shared site behaviour: the language dictionary, the saved language and theme,
   and the heritage-site cards built from JS/sites.js.
   Site names and descriptions live in JS/sites.js only, so there is one copy. */

const translate = {
  en: {
    Home: "Home",
    ExploreSites: "Explore Sites",
    BookTickets: "Book Tickets",
    Contact: "Contact",
    English: "English",
    Arabic: "Arabic",
    ThemeToggle: "Toggle dark mode",
    ToggleNavigation: "Open the menu",
    CloseNavigation: "Close the menu",
    LanguageLabel: "Choose a language",
    Login: "Login",
    DiscoverEgyptHeritage: "Discover Egypt's Heritage",
    Bookguidedtourstotimelesslandmarks: "Book guided tours to timeless landmarks",
    ExploreNow: "Explore Now",
    FamousHeritageSites: "Famous Heritage Sites in Egypt",
    Formore: "Plan your visit",
    p13: "Experience Egypt's heritage, where history lives in every stone and every street tells a timeless story.",
    h5: "links",
    OurServices: "Our Services",
    Portfolio: "Portfolio",
    Testimonials: "Testimonials",
    Support: "Support",
    TermsandCondition: "Terms and Condition",
    AboutUs: "About Us",
    Account: "Account",
    SIgnIn: "Sign In",
    Register: "Register",
    Blog: "Blog",
    ContactUs: "Contact Us",
    P14: "Get in touch with us by email. We are waiting for your message.",
    Readmore: "Read more",
    Booknow: "Book now",
    /* search, filters and favorites */
    SearchLabel: "Search heritage sites",
    SearchPlaceholder: "Search by name or place",
    SearchClear: "Clear the search",
    FilterGovernorate: "Governorate",
    FilterType: "Type",
    FilterAllGovernorates: "All governorates",
    FilterAllTypes: "All types",
    ResultsCount: "{count} of {total} sites",
    NoResultsTitle: "No sites match your search",
    NoResultsText: "Try another name or place, or clear the filters to see every site.",
    ResetFilters: "Clear filters",
    GovCairo: "Cairo",
    GovGiza: "Giza",
    GovAlexandria: "Alexandria",
    GovLuxor: "Luxor",
    GovAswan: "Aswan",
    TypeMosque: "Mosque",
    TypeMuseum: "Museum",
    TypeHouse: "Historic house",
    TypeCitadel: "Citadel",
    TypeWikala: "Wikala",
    TypeNilometer: "Nilometer",
    TypeTemple: "Temple",
    TypePyramid: "Pyramid",
    TypeNecropolis: "Necropolis",
    TypeLibrary: "Library",
    TypeCatacomb: "Catacombs",
    TypeMadrasa: "Madrasa",
    TypeComplex: "Complex",
    Favorites: "Favorites",
    SaveToFavorites: "Save to favorites",
    RemoveFromFavorites: "Remove from favorites",
    FavoritesTitle: "Your favorites",
    FavoritesLead: "The heritage sites you saved.",
    FavoritesEmptyTitle: "No saved sites yet",
    FavoritesEmptyText: "Tap the heart on any site to keep it here. Sign in and your saved sites follow you on every device.",
    FavoritesCount: "{count} saved",
    FavoritesClear: "Remove all",
    FavoritesNote: "Signed in, your favourites are saved to your account. Signed out, they stay in this browser only.",
    GalleryPrev: "Previous photo",
    GalleryNext: "Next photo",
    GalleryPhoto: "Show photo {n}",
    GalleryOpenFull: "Open the photo full screen",
    LightboxLabel: "Photo viewer",
    LightboxClose: "Close the photo",
    SkipToContent: "Skip to content",
    BackToTop: "Back to top",
    ShowResults: "Show results",
    /* "near me" */
    NearMe: "Near me",
    NearTitle: "The five closest sites to you",
    NearLocating: "Finding your location…",
    NearFromYou: "Closest to where you are now.",
    NearFromGov: "Closest to the middle of {gov}.",
    NearNoLocation: "We could not get your location: your browser may have blocked it, or it could not find you just now. Pick your governorate and we will show the five sites closest to it.",
    NearPickGov: "Your governorate",
    NearShow: "Show the closest five",
    NearRetry: "Try my location again",
    NearClose: "Close the closest sites",
    NearEmpty: "No site has a location yet.",
    /* the numbers strip, the featured sites and the timeline */
    StatsTitle: "Rahlat Turathna in numbers",
    StatsSites: "heritage sites",
    StatsGovernorates: "governorates",
    StatsHours: "of {total} sites with hours and ticket prices",
    FeaturedTitle: "Featured sites",
    FeaturedLead: "Three places to start with. Each one has its own page with the history, the hours and the tickets.",
    TimelineTitle: "Timeline",
    MainNav: "Main navigation",
    /* site details page */
    HistoryTitle: "History",
    GalleryTitle: "Gallery",
    VisitTitle: "Plan your visit",
    LocationLabel: "Location",
    HoursLabel: "Visiting hours",
    HoursNotPublished: "Opening hours are not published here yet. Check with the site before you travel.",
    HoursEveryDay: "Every day",
    HoursOpens: "Opens",
    HoursLastEntry: "Last entry",
    HoursSource: "Source",
    HoursChecked: "checked",
    HoursClosed: "Closed",
    MapNote: "Map from OpenStreetMap.",
    MapOpenLarge: "Open a larger map",
    OpenInMaps: "Open in Google Maps",
    BackToSites: "All heritage sites",
    MapTitle: "Map of the site",
    GetDirections: "Directions",
    MapUnavailable: "The map could not load here. Use the link below instead.",
    TourMapTitle: "Where we meet",
    ReviewTitle: "Reviews",
    ReviewNone: "No reviews yet",
    ReviewOne: "1 review",
    ReviewCount: "{count} reviews",
    ReviewAverage: "{rating} out of 5, from {count}",
    ReviewOutOf: "{rating} of 5",
    ReviewWrite: "Write a review",
    ReviewYourRating: "Your rating",
    ReviewStarsOf: "{count} out of 5 stars",
    ReviewCommentLabel: "Your comment (optional)",
    ReviewCommentHint: "A line or two about your visit. Up to 600 characters.",
    ReviewSubmit: "Send my review",
    ReviewUpdate: "Update my review",
    ReviewYourReview: "Your review",
    ReviewYours: "Yours",
    ReviewVisitor: "Visitor",
    ReviewWaiting: "Waiting for approval",
    ReviewHidden: "Hidden",
    ReviewSignInPrompt: "Sign in to leave a review.",
    ReviewSignInAction: "Sign in",
    ReviewEmpty: "No reviews yet. Be the first to say what you thought.",
    ReviewsLoading: "Loading the reviews…",
    ReviewThanks: "Thank you. Your review is waiting for the owner to approve it.",
    ReviewEditNote: "Changing your review sends it back for approval.",
    ErrReviewRating: "Choose a rating from 1 to 5 stars.",
    ErrReviewComment: "Keep the comment to 600 characters or fewer.",
    ErrReviewExists: "You have already reviewed this. Edit your review above instead.",
    SiteNotFound: "Site not found",
    SiteNotFoundText: "This page needs one of the sites from the list. Go back to the sites page and choose one.",
    PhotoCredit: "Photo",
    HeroCreditsLabel: "Hero photo",
    HeroPhotosLabel: "Hero photos",
    HeroArchivePhotos: "and two photos from the site's own archive",
    /* booking page */
    BookingHeroTitle: "Book a tour of Egypt's heritage",
    BookingHeroText: "Choose the site, the date and how many tickets you need. You will see everything you picked before you confirm.",
    BookingDetailsTitle: "Booking details",
    SummaryTitle: "Your selection",
    SummarySite: "Site",
    SummaryDate: "Date",
    SummaryTickets: "Tickets",
    SummaryVisitors: "Visitors",
    SummaryPrices: "Ticket prices",
    SummaryTotal: "Total",
    PriceNotListed: "Not published yet",
    PriceNotPublished: "Ticket prices for this site are not published here yet. Ask at the ticket office.",
    PriceSourceNote: "Prices from {source}, checked {date}. You pay at the ticket office.",
    FormSiteLabel: "Heritage site or trip",
    FormSitePlaceholder: "Choose a site",
    FormDateLabel: "Visit date",
    FormPartyLabel: "Who is visiting",
    FormPartyHint: "From 1 to 10 visitors in one booking.",
    FormNationalityLabel: "Ticket category",
    FareAdult: "Adult",
    FareFree: "Free",
    FareStudent: "Student",
    FareTicket: "Ticket",
    FareNotPriced: "At the ticket office",
    FareChooseSite: "Choose a heritage site to see its ticket prices.",
    FormNameLabel: "Full name",
    FormPhoneLabel: "Phone number",
    FormPhoneHint: "Include the country code, for example +20 100 123 4567.",
    FormEmailLabel: "Email address",
    FormSubmit: "Confirm booking",
    FormNote: "Demo page: your details stay in this page and are not sent anywhere.",
    SuccessTitle: "Your booking request is ready",
    SuccessLead: "Check your details below.",
    SuccessRef: "Booking reference",
    SuccessSaved: "Demo mode: the booking is saved in this browser only. Nothing was sent and no payment was taken.",
    SuccessNotSaved: "Demo mode: nothing was sent and no payment was taken. This browser did not let the page save the booking.",
    BookAnother: "Book another visit",
    StepperMinus: "Remove one ticket",
    StepperPlus: "Add one ticket",
    ErrSiteRequired: "Please choose a heritage site.",
    ErrDateRequired: "Please choose a visit date.",
    ErrDatePast: "The visit date cannot be in the past.",
    ErrPartyRange: "Choose between 1 and 10 visitors.",
    ErrNameRequired: "Please enter your full name.",
    ErrNameShort: "Please enter your full name, at least 3 letters.",
    ErrPhoneRequired: "Please enter your phone number.",
    ErrPhoneInvalid: "Please enter a valid phone number, 8 to 15 digits.",
    ErrEmailRequired: "Please enter your email address.",
    ErrEmailInvalid: "Please enter a valid email address.",
    /* login and signup */
    LoginHeroTitle: "Welcome back",
    LoginHeroText: "Sign in to keep your bookings and tickets in one place.",
    LoginCardTitle: "Sign in",
    LoginCardSub: "Enter your email and password to continue.",
    PasswordLabel: "Password",
    LoginRemember: "Remember me",
    LoginSubmit: "Sign in",
    LoginNote: "We use your email and password only to sign you in. Nothing is shared with anyone else.",
    ForgotLink: "Forgot your password?",
    ForgotHeroTitle: "Forgot your password?",
    ForgotHeroText: "Tell us the email you signed up with and we will send you a link to set a new one.",
    ForgotCardTitle: "Reset your password",
    ForgotCardSub: "Enter the email on your account and check your inbox.",
    ForgotSubmit: "Send the reset link",
    ForgotSending: "Sending...",
    ForgotSentTitle: "Check your email",
    ForgotSentText: "If that address has an account, a message from us is on its way with a link to set a new password. The link works once, and for one hour.",
    ForgotSentAgain: "Send it again",
    ForgotBackToLogin: "Back to sign in",
    ResetHeroTitle: "Set a new password",
    ResetHeroText: "Choose a password you have not used before.",
    ResetCardTitle: "Your new password",
    ResetCardSub: "Type it twice so we know it is right.",
    NewPasswordLabel: "New password",
    ResetSubmit: "Save the new password",
    ResetSaving: "Saving...",
    ResetDoneTitle: "Your password is updated",
    ResetDoneText: "You can sign in with the new password now, on every device.",
    ResetWaitingTitle: "Open the link from your email",
    ResetWaitingText: "This page needs the link we emailed you. Open it and you will land here to set a new password. If the link has expired, ask for a new one.",
    ResetAskNew: "Send me a new link",
    ErrPasswordShort: "Use at least 8 characters.",
    ErrPasswordMismatch: "The two passwords are not the same.",
    ErrEmailRate: "The site has sent all the emails it can for now. Try again in an hour.",
    LoginNoAccount: "New to Rahlat Turathna?",
    LoginCreateLink: "Create an account",
    LoginSuccessTitle: "You are signed in",
    LoginSuccessLead: "Your favourites and bookings are saved to your account now, on every device.",
    LoginSuccessDemo: "Sign out when you are on a shared computer.",
    LoginSignedInAs: "Signed in as",
    AuthGoHome: "Back to the site",
    AuthSignOut: "Sign out",
    ShowPassword: "Show password",
    HidePassword: "Hide password",
    SignupHeroTitle: "Create your account",
    SignupHeroText: "One account for your bookings, your tickets and the heritage sites you like.",
    SignupCardTitle: "New account",
    SignupCardSub: "Fill in your details to book faster next time.",
    SignupPasswordHint: "At least 8 characters, with one letter and one number.",
    ConfirmPasswordLabel: "Confirm password",
    SignupAgree: "I agree to the terms of use.",
    SignupSubmit: "Create account",
    SignupNote: "We use your email and phone only for your account and the bookings you make.",
    SignupHaveAccount: "Already have an account?",
    SignupLoginLink: "Sign in",
    SignupSuccessTitle: "Your account is ready",
    SignupSuccessLead: "You are signed in. Your favourites and bookings follow you on every device.",
    SignupSuccessDemo: "You can change your details later from your account page.",
    SignupGoLogin: "Continue to sign in",
    SignupStartOver: "Create another account",
    ErrPasswordRequired: "Please enter your password.",
    ErrPasswordShort: "Your password must be at least 8 characters.",
    ErrPasswordWeak: "Use at least one letter and one number in your password.",
    ErrConfirmRequired: "Please repeat your password.",
    ErrConfirmMismatch: "The two passwords do not match.",
    ErrAgreeRequired: "Please accept the terms of use first.",
    /* contact page */
    ContactHeroTitle: "Contact us",
    ContactHeroText: "A question about a site, a visit or a booking? Send us a message.",
    ContactCardTitle: "Send us a message",
    ContactCardSub: "Fill in the form and we will answer by email.",
    ContactSubjectLabel: "Subject",
    ContactMessageLabel: "Message",
    ContactMessageHint: "Tell us what you need and we will reply to the email you write above.",
    ContactSubmit: "Compose the email",
    ContactNote: "We read every message here and answer the email you write above.",
    ContactDirectLabel: "No mail app set up? Write to us at",
    ContactReady: "Your mail app should now be open with the message ready to send.",
    ErrSubjectRequired: "Please add a subject.",
    ErrSubjectShort: "Please add a subject of at least 3 characters.",
    ErrMessageRequired: "Please write your message.",
    ErrMessageShort: "Please write a little more, at least 10 characters.",
    /* accounts, bookings and the admin page */
    MyAccount: "My account",
    AuthOffTitle: "Accounts are not switched on yet",
    AuthOffText: "The site's database has not been connected yet, so sign-in and sign-up are unavailable. Browsing the sites, search and the contact form all work.",
    AuthOffBooking: "Booking is not switched on yet. Send us a message from the contact page and we will arrange your visit by hand.",
    ErrAuthCredentials: "Wrong email or password.",
    ErrAuthEmailNotConfirmed: "Confirm your email first: open the link we sent you.",
    ErrAuthExists: "An account with this email already exists. Sign in instead.",
    ErrAuthRate: "Too many attempts. Wait a minute and try again.",
    ErrNetwork: "We could not reach the server. Check your connection and try again.",
    ErrGeneric: "Something went wrong. Please try again.",
    ErrNotAllowed: "You are not allowed to do that.",
    ErrNotSignedIn: "Sign in first.",
    ErrBookingSave: "We could not save your booking. Please try again.",
    SigningIn: "Signing in...",
    CreatingAccount: "Creating your account...",
    SavingBooking: "Saving...",
    SignupConfirmTitle: "Check your email",
    SignupConfirmLead: "We sent a confirmation link to the address you just wrote, so you confirm your own account. Open it on this device, then sign in.",
    SignupConfirmGoLogin: "Go to sign in",
    SignupResendAsk: "Did the message not arrive?",
    SignupResendLink: "Send it again",
    SignupResent: "Sent again. Check your inbox, and the spam folder if it is not there.",
    /* the page the confirmation link lands on */
    ConfirmHeroTitle: "Confirming your email",
    ConfirmHeroText: "This page finishes the sign-up: it confirms your address, then you are in.",
    ConfirmCheckingTitle: "Checking your link",
    ConfirmCheckingText: "One moment while we confirm your email address.",
    ConfirmDoneTitle: "Your email is confirmed",
    ConfirmDoneText: "Your account is ready and you are signed in on this device. Your bookings and your favourites follow you from here.",
    ConfirmDoneAccount: "Go to my account",
    ConfirmDoneHome: "Back to the site",
    ConfirmProblemTitle: "This link did not work",
    ConfirmProblemText: "A confirmation link works once, and only in the browser you signed up with. If you already opened it on another device, sign in instead. Otherwise write your email and we will send a fresh link.",
    ConfirmResend: "Send a new link",
    ConfirmSending: "Sending...",
    ConfirmAgain: "Send it again",
    ConfirmBackToLogin: "Back to sign in",
    ConfirmSentTitle: "Check your email",
    ConfirmSentText: "If that address still needs confirming, a new message is on its way. Open the link in it on this device and your account is ready.",
    ConfirmSpamHint: "The message comes from the site's own address. If you cannot see it after a minute, look in the spam folder.",
    BookingSignInRequired: "Sign in to finish this booking. It takes a minute, and your booking is then saved to your account.",
    BookingSignInLink: "Sign in or create an account",
    FormTimeLabel: "Visit time",
    FormTimeHint: "The time you would like to arrive.",
    ErrTimeRequired: "Please choose a time.",
    FormPartySizeLabel: "Number of visitors",
    FormNotesLabel: "Notes (optional)",
    FormNotesHint: "Anything we should know: a school group, a wheelchair, a guide.",
    ErrNotesLong: "Please keep your notes under 500 characters.",
    BookingNote: "Every booking is a request: we answer by phone or email to confirm it. Nothing is paid on this page.",
    SuccessTitle: "Your booking is saved",
    SuccessLead: "We have your request. Keep the reference below: your visit is confirmed once we answer you by phone or email.",
    SuccessSaved: "Saved to your account.",
    SuccessNotSaved: "Saved on this page only: we could not reach the server.",
    SiteBookingTitle: "Book a visit to this site",
    SiteBookingLead: "Tell us when you are coming and how many of you there are. We confirm every booking by phone or email.",
    SiteBookingSubmit: "Request this visit",
    SiteBookingDoneTitle: "Your booking is saved",
    SiteBookingDoneText: "This is a request: your visit is confirmed once we answer you by phone or email.",
    SiteBookingAnother: "Book another visit",
    FavoritesSyncNote: "Sign in to keep your favourites on every device.",
    FavSaveFailed: "We could not save that favourite. Check your connection and try again.",
    AccountSignOut: "Sign out",
    AccountHeroTitle: "My account",
    AccountHeroText: "Your details, your bookings and the sites you saved.",
    AccountDetails: "Your details",
    AccountNameLabel: "Name",
    AccountEmailLabel: "Email",
    AccountPhoneLabel: "Phone",
    AccountMyBookings: "My bookings",
    AccountNoBookings: "You have no bookings yet.",
    AccountNotSignedIn: "Sign in to see your bookings.",
    AdminHeroTitle: "Dashboard",
    AdminHeroText: "Everything happening on Rahlat Turathna, in one place.",
    AdminTabOverview: "Overview",
    AdminTabBookings: "Bookings",
    AdminTabUsers: "Accounts",
    AdminTabFavourites: "Favourites",
    AdminTabMessages: "Messages",
    AdminTabReviews: "Reviews",
    AdminTabPhotos: "Site photos",
    AdminTabQr: "QR cards",
    AdminQrLead: "A card for each site, with a code a visitor scans on his phone to open that site's page. Print them, cut them out, and put each card where its site is.",
    AdminQrOpen: "Open the printable cards",
    AdminQrStep1: "Print the sheet on A4 paper, in colour or in black.",
    AdminQrStep2: "Cut along the dashed line: four cards to a page.",
    AdminQrStep3: "Put the card at the site, and the visitor scans it to open the page.",
    QrHeroTitle: "QR cards for the sites",
    QrHeroText: "One card for each site. Print it, cut it out, and the visitor scans the code to open that site's page on his phone.",
    QrPrintAll: "Print the cards",
    QrPrintOne: "Print this one",
    QrWithPhotos: "Print with the photos",
    QrCount: "{count} cards, four to an A4 page",
    QrHelp: "Four cards to an A4 page, with a dashed line to cut along. The button on a card prints that card alone.",
    AdminPhotosLead: "Every site has a photo of its own. Upload a picture you took and it replaces the built-in one on the site, on the cards, and in the preview when the link is shared.",
    AdminPhotoYour: "Your photo",
    AdminPhotoBuiltin: "Built-in photo",
    AdminPhotoUpload: "Upload a photo",
    AdminPhotoChange: "Replace the photo",
    AdminPhotoReset: "Back to the built-in photo",
    AdminPhotoResetConfirm: "Put the built-in photo back? The picture you uploaded is deleted.",
    AdminPhotoWorking: "Shrinking and uploading the photo...",
    AdminPhotoSaved: "The photo is on the site now.",
    AdminPhotoResetDone: "The built-in photo is back.",
    AdminPhotoBadFile: "That file is not a photo the browser can open. Try a JPG or a PNG.",
    AdminPhotoHint: "JPG or PNG, from your phone or your computer. It is shrunk to 1600px before it goes up.",
    AdminReviewNone: "No reviews have been written yet.",
    AdminReviewApprove: "Approve",
    AdminReviewHide: "Hide",
    AdminReviewDelete: "Delete",
    AdminReviewDeleteConfirm: "Delete this review for good?",
    AdminReviewApproved: "The review is on the site now.",
    AdminReviewHiddenMsg: "The review is hidden.",
    AdminReviewDeleted: "The review is gone.",
    AdminReviewFilterPending: "Waiting",
    AdminReviewFilterApproved: "On the site",
    AdminReviewFilterHidden: "Hidden",
    AdminReviewOnSite: "On",
    AdminTourPhotoUpload: "Upload a photo",
    AdminTourPhotoUploading: "Shrinking and uploading...",
    AdminTourPhotoUploaded: "Uploaded. Save the tour to keep it.",
    StatusReviewPending: "Waiting",
    StatusReviewApproved: "On the site",
    StatusReviewHidden: "Hidden",
    AdminTourMapTitle: "Meeting point on the map",
    AdminTourLat: "Latitude",
    AdminTourLng: "Longitude",
    AdminTourCoordsHint: "Optional. Leave both empty and the map shows the first site on the tour.",
    AdminRefresh: "Refresh",
    AdminStatToday: "Bookings today",
    AdminStatWeek: "Bookings this week",
    AdminStatPending: "Awaiting confirmation",
    AdminStatConfirmed: "Confirmed",
    AdminStatUsers: "Registered accounts",
    AdminStatMessages: "New messages",
    AdminTopSites: "Most booked sites",
    AdminTopSaved: "Most saved sites",
    AdminNoData: "Nothing yet.",
    AdminFilterStatus: "Status",
    AdminFilterAll: "All",
    AdminFilterFrom: "Visit from",
    AdminFilterTo: "Visit to",
    AdminFilterClear: "Clear filters",
    AdminFilterNew: "New only",
    AdminFilterDone: "Done only",
    AdminShow: "Show",
    AdminShowing: "{count} of {total}",
    AdminUsersName: "Name",
    AdminUsersEmail: "Email",
    AdminUsersPhone: "Phone",
    AdminUsersJoined: "Signed up",
    AdminUsersBookings: "Bookings",
    AdminFavTotal: "{count} saves",
    AdminMessagesEmpty: "No messages yet.",
    AdminMessageMarkDone: "Mark as done",
    AdminMessageMarkNew: "Mark as new",
    AdminLoading: "Loading...",
    ContactSaved: "Your message is with us. We answer by email.",
    ContactSending: "Sending...",
    ErrMessageSave: "We could not send your message. Please try again, or write to us at the address below.",
    AdminOnly: "This page is for the site owner. Sign in with the owner's account to see the bookings.",
    AdminNotAdmin: "This account is not the site owner, so it cannot see every booking.",
    AdminCount: "{count} bookings",
    AdminEmpty: "No bookings yet.",
    AdminSearchPlaceholder: "Search by name, phone, reference or site",
    AdminStatus: "Status",
    AdminReference: "Reference",
    AdminCreated: "Requested",
    AdminVisit: "Visit",
    AdminParty: "Visitors",
    AdminContact: "Contact",
    AdminNotes: "Notes",
    AdminTotal: "Total",
    AdminSite: "Site",
    StatusPending: "Awaiting confirmation",
    StatusConfirmed: "Confirmed",
    StatusCancelled: "Cancelled",
    AdminStatusChanged: "Status updated.",
    AdminLoadFailed: "We could not load the bookings.",
    /* tours */
    NavTours: "Tours",
    ToursHeroTitle: "Guided tours",
    ToursHeroText: "Dated walks with a guide, run by Rahlat Turathna. Choose a date and book your seat.",
    ToursLead: "Every tour below has its own dates and a set number of seats. Seats are held the moment you book.",
    ShareTitle: "Share this page",
    ShareWhatsApp: "WhatsApp",
    ShareFacebook: "Facebook",
    ShareCopy: "Copy link",
    ShareCopied: "Link copied",
    ToursLoading: "Loading the tours...",
    ToursFailed: "We could not load the tours. Try again in a moment.",
    ToursEmptyTitle: "No tours are on offer yet",
    ToursEmptyText: "New tours appear here as soon as they are announced.",
    TourDuration: "{count} minutes",
    TourDurationShort: "{count} min",
    TourDurationLabel: "Duration",
    TourPerPerson: "per person",
    TourPerPersonEgyptian: "per person, Egyptian",
    TourPerPersonForeignLabel: "per person, non-Egyptian",
    TourPerPersonForeign: "Non-Egyptian: {price}",
    TourMinSeatsLabel: "Minimum to run",
    TourMinSeatsValue: "{count} people",
    TourMinShort: "Min {count}",
    TourMinRule: "This tour runs only when at least {count} people have booked. If the number has not reached that by the day of the tour, it is called off and everyone who booked is told.",
    TourMinMore: "{count} more to reach the minimum on this date.",
    TourMinReached: "This date has reached the minimum.",
    TourVisitorType: "Egyptian or not",
    TourVisitorEgyptian: "Egyptian",
    TourVisitorForeign: "Non-Egyptian",
    TourVisitorHint: "Site tickets cost more for visitors who are not Egyptian, so the seat price follows what you pick.",
    TourSeatsLeft: "{count} seats left",
    TourOneSeatLeft: "1 seat left",
    TourSoldOut: "Fully booked",
    TourNextDate: "Next date",
    TourNoDates: "No dates announced yet",
    TourSeeDates: "See the dates",
    TourBack: "All tours",
    TourAbout: "About this tour",
    TourIncluded: "What is included",
    TourMeeting: "Meeting point",
    TourCovers: "Sites on this tour",
    TourDatesTitle: "Dates",
    TourDatesLead: "Choose the date you want. Your seats are held as soon as you book, and we confirm the booking afterwards.",
    TourDatesEmpty: "No dates are open for booking right now. Check back soon.",
    TourBookTitle: "Book this tour",
    TourChooseDate: "Choose a date",
    TourParty: "How many seats",
    TourPartyHint: "From 1 to 10 seats in one booking.",
    TourTotal: "Total",
    TourSubmit: "Request these seats",
    TourBookingNote: "We confirm every booking by phone or email. Nothing is charged on this page.",
    TourBookingDoneTitle: "Seats requested",
    TourBookingDoneText: "We have your request and will confirm it by phone or email. Keep your reference number.",
    TourBookingAgain: "Book another date",
    TourSignInRequired: "Sign in to book a seat on this tour.",
    TourLoading: "Loading the tour...",
    TourNotFound: "Tour not found",
    TourNotFoundText: "This page needs a tour from the list. Go back to the tours page and choose one.",
    TourSaving: "Sending...",
    ErrTourFull: "Those seats have just gone. Choose another date, or fewer seats.",
    ErrSessionClosed: "That date is closed for booking. Choose another one.",
    ErrSessionGone: "That date is no longer on the site. Reload the page.",
    ErrTourGone: "This tour is no longer on the site.",
    ErrSeatsRange: "Choose between 1 and 10 seats.",
    ErrTourSave: "We could not send your request. Please try again.",
    SummaryTour: "Tour",
    /* the tours tab of the dashboard */
    AdminTabTours: "Tours",
    AdminTourNew: "New tour",
    AdminTourEdit: "Edit",
    AdminTourDelete: "Delete",
    AdminTourDeleteConfirm: "Delete this tour and all its dates? Bookings already made stay in the bookings list.",
    AdminTourSaved: "Tour saved.",
    AdminTourDeleted: "Tour deleted.",
    AdminTourTitleEn: "Title (English)",
    AdminTourTitleAr: "Title (Arabic)",
    AdminTourSummary: "Short summary",
    AdminTourDescription: "Description",
    AdminTourSites: "Sites on the tour",
    AdminTourSitesHint: "Choose one or more sites. They are shown on the tour page.",
    AdminTourDuration: "Duration (minutes)",
    AdminTourPrice: "Price per person (Egyptian)",
    AdminTourPriceHint: "What an Egyptian visitor pays, in the currency you choose.",
    AdminTourPriceForeign: "Price per person (non-Egyptian)",
    AdminTourPriceForeignHint: "What a visitor who is not Egyptian pays. Leave it empty to charge everyone the Egyptian price.",
    AdminTourMinSeats: "Minimum to run (people)",
    AdminTourMinSeatsHint: "The tour runs only when this many seats are booked. Leave it empty for no minimum.",
    AdminTourMinFlag: "Below the minimum: {taken} of {min}",
    AdminTierEgyptian: "Egyptian price",
    AdminTierForeign: "Non-Egyptian price",
    AdminTourCurrency: "Currency",
    AdminTourMeeting: "Meeting point",
    AdminTourIncluded: "What is included",
    AdminTourIncludedHint: "One item per line.",
    AdminTourPhoto: "Photo",
    AdminTourPhotoNone: "No photo",
    AdminTourPhotoHint: "Upload a photo from your phone, choose one of the site photos, or paste a link to your own.",
    AdminTourStatus: "Visibility",
    AdminTourStatusPublished: "On the site",
    AdminTourStatusDraft: "Draft, hidden",
    AdminTourStatusArchived: "Archived, hidden",
    AdminTourSlug: "Link name",
    AdminTourSlugHint: "Used in the address of the tour page: letters, numbers and dashes.",
    AdminTourSave: "Save the tour",
    AdminTourCancel: "Cancel",
    AdminTourNone: "No tours yet. Create the first one.",
    AdminTourSessions: "Dates and seats",
    AdminTourSessionDate: "Date",
    AdminTourSessionTime: "Start time",
    AdminTourSessionSeats: "Seats",
    AdminTourSessionAdd: "Add this date",
    AdminTourSessionBooked: "{taken} of {total} booked",
    AdminTourSessionSaved: "Date saved.",
    AdminTourSessionGone: "Date deleted.",
    AdminTourSessionSeatsHint: "From 1 to 200 seats.",
    AdminTourSessionFull: "Fully booked",
    AdminTourSessionOpen: "Reopen booking",
    AdminTourSessionClosed: "Close booking",
    AdminTourSessionStatusClosed: "Closed",
    AdminTourSessionStatusOpen: "Open for booking",
    AdminTourSessionDelete: "Delete date",
    AdminTourSessionDeleteConfirm: "Delete this date? Bookings already made stay in the bookings list.",
    AdminTourBookings: "Who booked",
    AdminTourNoBookings: "Nobody has booked a seat yet.",
    AdminTourOpenFirst: "Save the tour first, then add its dates.",
    AdminTourRequired: "A title in English and a link name are needed.",
    AdminTourSaveFailed: "We could not save the tour.",
    AdminTourLangHint: "Arabic is optional: leave it empty and the English text is shown.",
    AdminTourSummaryHint: "One or two lines. Shown on the tours page.",
    AdminTourSummaryAr: "Short summary (Arabic)",
    AdminTourDescriptionAr: "Description (Arabic)",
    AdminTourMeetingAr: "Meeting point (Arabic)",
    AdminTourIncludedAr: "What is included (Arabic)",
    AdminTourUpcoming: "{count} dates open",
    AdminTourNoUpcoming: "No open dates",
    AdminTourSeatsTaken: "{count} booked",
    AdminKindTour: "Tour",
    AdminKindSite: "Site visit",

    /* the map page: one map of every site, and the ways into it */
    NavMap: "Map",
    MapTitle: "Map of the heritage sites",
    MapLead: "All twenty-six sites on one map. Tap a pin to see the place, then tap the card to open its page.",
    MapFilterLabel: "Choose a governorate",
    MapAll: "All sites",
    MapSites: "sites",
    MapListTitle: "The sites on this map",
    MapOpenSite: "Open the site page",
    MapFailed: "The map could not load. The list of sites is still below.",
    MapCta: "See all 26 sites on the map",
  },
  ar: {
    Home: "الصفحة الرئيسية",
    ExploreSites: "استكشف المواقع",
    BookTickets: "احجز التذاكر",
    Contact: "اتصل بنا",
    English: "الانجليزية",
    Arabic: "العربية",
    ThemeToggle: "تبديل الوضع الليلي",
    ToggleNavigation: "افتح القائمة",
    CloseNavigation: "اقفل القائمة",
    LanguageLabel: "اختر اللغة",
    Login: "تسجيل دخول",
    DiscoverEgyptHeritage: "اكتشف تراث مصر",
    Bookguidedtourstotimelesslandmarks: "احجز جولات إرشادية لأهم المعالم الخالدة",
    ExploreNow: "استكشف الآن",
    FamousHeritageSites: "أشهر مواقع التراث في مصر",
    Formore: "خطط زيارتك",
    p13: "اكتشف تراث مصر، حيث يعيش التاريخ في كل حجر وكل شارع يروي قصة خالدة.",
    h5: "الروابط",
    OurServices: "خدماتنا",
    Portfolio: "أعمالنا",
    Testimonials: "الشهادات",
    Support: "الدعم",
    TermsandCondition: "الشروط والأحكام",
    AboutUs: "معلومات عنا",
    Account: "الحساب",
    SIgnIn: "تسجيل الدخول",
    Register: "تسجيل",
    Blog: "المدونة",
    ContactUs: "اتصل بنا",
    P14: "تواصل معنا عبر البريد الإلكتروني. نحن في انتظار رسالتك.",
    Readmore: "اقرأ المزيد",
    Booknow: "احجز الآن",
    /* search, filters and favorites */
    SearchLabel: "ابحث في المواقع التراثية",
    SearchPlaceholder: "ابحث بالاسم أو المكان",
    SearchClear: "امسح البحث",
    FilterGovernorate: "المحافظة",
    FilterType: "النوع",
    FilterAllGovernorates: "كل المحافظات",
    FilterAllTypes: "كل الأنواع",
    ResultsCount: "{count} من {total} موقع",
    NoResultsTitle: "مفيش مواقع مطابقة لبحثك",
    NoResultsText: "جرّب اسم أو مكان تاني، أو امسح الفلاتر عشان تشوف المواقع كلها.",
    ResetFilters: "امسح الفلاتر",
    GovCairo: "القاهرة",
    GovGiza: "الجيزة",
    GovAlexandria: "الإسكندرية",
    GovLuxor: "الأقصر",
    GovAswan: "أسوان",
    TypeMosque: "مسجد",
    TypeMuseum: "متحف",
    TypeHouse: "منزل تاريخي",
    TypeCitadel: "قلعة",
    TypeWikala: "وكالة",
    TypeNilometer: "مقياس النيل",
    TypeTemple: "معبد",
    TypePyramid: "هرم",
    TypeNecropolis: "جبانة",
    TypeLibrary: "مكتبة",
    TypeCatacomb: "كاتاكومب",
    TypeMadrasa: "مدرسة",
    TypeComplex: "مجموعة",
    Favorites: "المفضلة",
    SaveToFavorites: "أضف للمفضلة",
    RemoveFromFavorites: "احذف من المفضلة",
    FavoritesTitle: "مفضلتك",
    FavoritesLead: "المواقع التراثية اللي حفظتها.",
    FavoritesEmptyTitle: "مفيش مواقع محفوظة لسه",
    FavoritesEmptyText: "دوس على القلب في أي موقع عشان تحفظه هنا. سجّل الدخول والمحفوظات هتمشي معاك على أي جهاز.",
    FavoritesCount: "{count} في المفضلة",
    FavoritesClear: "احذف الكل",
    FavoritesNote: "لو مسجّل الدخول، مفضلاتك محفوظة في حسابك. ولو مش مسجّل، بتفضل في المتصفح ده بس.",
    GalleryPrev: "الصورة السابقة",
    GalleryNext: "الصورة التالية",
    GalleryPhoto: "اعرض الصورة {n}",
    GalleryOpenFull: "افتح الصورة على الشاشة كلها",
    LightboxLabel: "عارض الصور",
    LightboxClose: "اقفل الصورة",
    SkipToContent: "تخطَّ إلى المحتوى",
    BackToTop: "لأعلى الصفحة",
    ShowResults: "اعرض النتائج",
    /* "قريب مني" */
    NearMe: "قريب مني",
    NearTitle: "أقرب خمس مواقع ليك",
    NearLocating: "بندوّر على موقعك…",
    NearFromYou: "أقرب خمس مواقع من مكانك الحالي.",
    NearFromGov: "أقرب خمس مواقع من نص محافظة {gov}.",
    NearNoLocation: "مقدرناش نعرف مكانك: يمكن المتصفح رفض الإذن، أو مقدرش يحدد موقعك دلوقتي. اختار محافظتك ونعرضلك أقرب خمس مواقع ليها.",
    NearPickGov: "محافظتك",
    NearShow: "اعرض أقرب خمس",
    NearRetry: "جرّب موقعي تاني",
    NearClose: "اقفل أقرب المواقع",
    NearEmpty: "مفيش موقع عنده إحداثيات لسه.",
    /* شريط الأرقام والمواقع المختارة والخط الزمني */
    StatsTitle: "رحلتنا في أرقام",
    StatsSites: "موقع تراثي",
    StatsGovernorates: "محافظات",
    StatsHours: "من {total} موقع بمواعيد وأسعار تذاكر",
    FeaturedTitle: "مواقع مختارة",
    FeaturedLead: "ثلاثة أماكن تبدأ بها. كل واحد له صفحة فيها التاريخ والمواعيد والتذاكر.",
    TimelineTitle: "الخط الزمني",
    MainNav: "التنقل الرئيسي",
    /* site details page */
    HistoryTitle: "نبذة تاريخية",
    GalleryTitle: "صور الموقع",
    VisitTitle: "خطط لزيارتك",
    LocationLabel: "الموقع",
    HoursLabel: "مواعيد الزيارة",
    HoursNotPublished: "مواعيد الزيارة غير معلنة على الموقع حتى الآن. تأكد منها قبل ما تسافر.",
    HoursEveryDay: "كل يوم",
    HoursOpens: "يفتح",
    HoursLastEntry: "آخر دخول",
    HoursSource: "المصدر",
    HoursChecked: "آخر تحديث",
    HoursClosed: "مقفول",
    MapNote: "الخريطة من OpenStreetMap.",
    MapOpenLarge: "افتح خريطة أكبر",
    OpenInMaps: "افتح في خرائط جوجل",
    BackToSites: "كل المواقع التراثية",
    MapTitle: "خريطة الموقع",
    GetDirections: "الاتجاهات",
    MapUnavailable: "الخريطة مش راضية تتحمل هنا. استخدم اللينك اللي تحت.",
    TourMapTitle: "مكان التجمع",
    ReviewTitle: "التقييمات",
    ReviewNone: "لسه مفيش تقييمات",
    ReviewOne: "تقييم واحد",
    ReviewCount: "{count} تقييم",
    ReviewAverage: "{rating} من ٥، من {count}",
    ReviewOutOf: "{rating} من ٥",
    ReviewWrite: "اكتب تقييمك",
    ReviewYourRating: "تقييمك",
    ReviewStarsOf: "{count} من ٥ نجوم",
    ReviewCommentLabel: "تعليقك (اختياري)",
    ReviewCommentHint: "سطر أو اتنين عن زيارتك. لحد ٦٠٠ حرف.",
    ReviewSubmit: "ابعت التقييم",
    ReviewUpdate: "عدّل تقييمي",
    ReviewYourReview: "تقييمك",
    ReviewYours: "تقييمك",
    ReviewVisitor: "زائر",
    ReviewWaiting: "مستني الموافقة",
    ReviewHidden: "مخفي",
    ReviewSignInPrompt: "سجّل دخول عشان تكتب تقييم.",
    ReviewSignInAction: "تسجيل الدخول",
    ReviewEmpty: "لسه مفيش تقييمات. كن أول واحد يقول رأيه.",
    ReviewsLoading: "بيحمّل التقييمات…",
    ReviewThanks: "شكرًا. تقييمك مستني موافقة صاحب الموقع.",
    ReviewEditNote: "لو عدّلت تقييمك، بيرجع للمراجعة تاني.",
    ErrReviewRating: "اختار تقييم من نجمة لخمس نجوم.",
    ErrReviewComment: "خلي التعليق ٦٠٠ حرف أو أقل.",
    ErrReviewExists: "انت قيّمت المكان ده قبل كده. عدّل تقييمك من الفورم اللي فوق.",
    SiteNotFound: "الموقع غير موجود",
    SiteNotFoundText: "الصفحة دي محتاجة موقع من القائمة. ارجع لصفحة المواقع واختار واحد.",
    PhotoCredit: "الصورة",
    HeroCreditsLabel: "صورة الغلاف",
    HeroPhotosLabel: "صور الغلاف",
    HeroArchivePhotos: "ومعها صورتان من أرشيف الموقع",
    /* booking page */
    BookingHeroTitle: "احجز جولتك لاكتشاف تراث مصر",
    BookingHeroText: "اختر الموقع والتاريخ وعدد التذاكر، وسترى كل ما اخترته قبل تأكيد الحجز.",
    BookingDetailsTitle: "بيانات الحجز",
    SummaryTitle: "اختيارك",
    SummarySite: "الموقع",
    SummaryDate: "التاريخ",
    SummaryTickets: "التذاكر",
    SummaryVisitors: "عدد الأفراد",
    SummaryPrices: "أسعار التذاكر",
    SummaryTotal: "الإجمالي",
    PriceNotListed: "غير معلن بعد",
    PriceNotPublished: "أسعار التذاكر للموقع ده غير معلنة هنا لسه. اسأل في شباك التذاكر.",
    PriceSourceNote: "الأسعار من {source}، آخر تحديث {date}. الدفع في شباك التذاكر.",
    FormSiteLabel: "الموقع أو الرحلة",
    FormSitePlaceholder: "اختر موقعًا",
    FormDateLabel: "تاريخ الزيارة",
    FormPartyLabel: "مين هيزور",
    FormPartyHint: "من ١ إلى ١٠ أفراد في الحجز الواحد.",
    FormNationalityLabel: "فئة التذكرة",
    FareAdult: "بالغ",
    FareFree: "مجانًا",
    FareStudent: "طالب",
    FareTicket: "تذكرة",
    FareNotPriced: "في شباك التذاكر",
    FareChooseSite: "اختار موقع تراثي عشان تشوف أسعار تذاكره.",
    FormNameLabel: "الاسم بالكامل",
    FormPhoneLabel: "رقم الهاتف",
    FormPhoneHint: "اكتب كود الدولة، مثال: ‎+20 100 123 4567",
    FormEmailLabel: "البريد الإلكتروني",
    FormSubmit: "تأكيد الحجز",
    FormNote: "صفحة تجريبية: بياناتك تبقى في هذه الصفحة ولا تُرسل إلى أي مكان.",
    SuccessTitle: "طلب حجزك جاهز",
    SuccessLead: "راجع بياناتك بالأسفل.",
    SuccessRef: "رقم الحجز",
    SuccessSaved: "وضع تجريبي: الحجز محفوظ في المتصفح ده بس. مفيش حاجة اتبعتت ومفيش دفع حصل.",
    SuccessNotSaved: "وضع تجريبي: مفيش حاجة اتبعتت ومفيش دفع حصل. المتصفح منع الصفحة إنها تحفظ الحجز.",
    BookAnother: "احجز زيارة أخرى",
    StepperMinus: "احذف تذكرة",
    StepperPlus: "أضف تذكرة",
    ErrSiteRequired: "من فضلك اختر موقعًا تراثيًا.",
    ErrDateRequired: "من فضلك اختر تاريخ الزيارة.",
    ErrDatePast: "تاريخ الزيارة لا يمكن أن يكون في الماضي.",
    ErrPartyRange: "اختار من ١ إلى ١٠ أفراد.",
    ErrNameRequired: "من فضلك اكتب اسمك بالكامل.",
    ErrNameShort: "من فضلك اكتب اسمك بالكامل، ٣ أحرف على الأقل.",
    ErrPhoneRequired: "من فضلك اكتب رقم هاتفك.",
    ErrPhoneInvalid: "من فضلك اكتب رقم هاتف صحيح، من ٨ إلى ١٥ رقمًا.",
    ErrEmailRequired: "من فضلك اكتب بريدك الإلكتروني.",
    ErrEmailInvalid: "من فضلك اكتب بريدًا إلكترونيًا صحيحًا.",
    /* login and signup */
    LoginHeroTitle: "أهلاً بعودتك",
    LoginHeroText: "سجّل الدخول لتحتفظ بحجوزاتك وتذاكرك في مكان واحد.",
    LoginCardTitle: "تسجيل الدخول",
    LoginCardSub: "اكتب بريدك الإلكتروني وكلمة المرور للمتابعة.",
    PasswordLabel: "كلمة المرور",
    LoginRemember: "تذكرني",
    LoginSubmit: "دخول",
    LoginNote: "بنستخدم بريدك وكلمة المرور عشان تدخل بس، ومش بنشاركهم مع حد.",
    ForgotLink: "نسيت كلمة المرور؟",
    ForgotHeroTitle: "نسيت كلمة المرور؟",
    ForgotHeroText: "اكتب الإيميل اللي سجلت بيه وهنبعتلك لينك تعمل بيه كلمة مرور جديدة.",
    ForgotCardTitle: "تغيير كلمة المرور",
    ForgotCardSub: "اكتب إيميل حسابك وبص على بريدك.",
    ForgotSubmit: "ابعت لينك التغيير",
    ForgotSending: "بنبعت...",
    ForgotSentTitle: "بص على بريدك",
    ForgotSentText: "لو الإيميل ده عليه حساب، هتلاقي رسالة مننا فيها لينك تعمل بيه كلمة مرور جديدة. اللينك بيشتغل مرة واحدة وصالح لمدة ساعة.",
    ForgotSentAgain: "ابعته تاني",
    ForgotBackToLogin: "رجوع لتسجيل الدخول",
    ResetHeroTitle: "كلمة مرور جديدة",
    ResetHeroText: "اختار كلمة مرور جديدة متكونش استخدمتها قبل كده.",
    ResetCardTitle: "كلمة المرور الجديدة",
    ResetCardSub: "اكتبها مرتين عشان نتأكد إنها صح.",
    NewPasswordLabel: "كلمة المرور الجديدة",
    ResetSubmit: "احفظ كلمة المرور",
    ResetSaving: "بنحفظ...",
    ResetDoneTitle: "تم تغيير كلمة المرور",
    ResetDoneText: "تقدر تسجل دخول بكلمة المرور الجديدة دلوقتي، من أي جهاز.",
    ResetWaitingTitle: "افتح اللينك اللي في الإيميل",
    ResetWaitingText: "الصفحة دي محتاجة اللينك اللي بعتناه على بريدك. افتحه وهتوصل هنا تظبط كلمة المرور. ولو انتهت صلاحيته، اطلب واحد جديد.",
    ResetAskNew: "ابعتلي لينك جديد",
    ErrPasswordShort: "كلمة المرور لازم ٨ حروف على الأقل.",
    ErrPasswordMismatch: "كلمتين المرور مش زي بعض.",
    ErrEmailRate: "الموقع بعت أقصى عدد رسائل مسموح بيه دلوقتي. جرب تاني بعد ساعة.",
    LoginNoAccount: "ليس لديك حساب؟",
    LoginCreateLink: "أنشئ حسابًا",
    LoginSuccessTitle: "تم تسجيل الدخول",
    LoginSuccessLead: "مفضلاتك وحجوزاتك بقت محفوظة في حسابك، على أي جهاز.",
    LoginSuccessDemo: "سجّل الخروج لو بتستخدم جهاز مشترك.",
    LoginSignedInAs: "مسجّل الدخول باسم",
    AuthGoHome: "رجوع للموقع",
    AuthSignOut: "تسجيل الخروج",
    ShowPassword: "إظهار كلمة المرور",
    HidePassword: "إخفاء كلمة المرور",
    SignupHeroTitle: "أنشئ حسابك",
    SignupHeroText: "حساب واحد لحجوزاتك وتذاكرك والمواقع التراثية اللي تحبها.",
    SignupCardTitle: "حساب جديد",
    SignupCardSub: "اكتب بياناتك لتحجز أسرع في المرة الجاية.",
    SignupPasswordHint: "٨ أحرف على الأقل، وفيها حرف ورقم.",
    ConfirmPasswordLabel: "تأكيد كلمة المرور",
    SignupAgree: "أوافق على شروط الاستخدام.",
    SignupSubmit: "إنشاء الحساب",
    SignupNote: "بنستخدم بريدك وتليفونك لحسابك وللحجوزات اللي بتعملها بس.",
    SignupHaveAccount: "عندك حساب بالفعل؟",
    SignupLoginLink: "تسجيل الدخول",
    SignupSuccessTitle: "حسابك جاهز",
    SignupSuccessLead: "أنت مسجّل الدخول. مفضلاتك وحجوزاتك هتمشي معاك على أي جهاز.",
    SignupSuccessDemo: "تقدر تعدّل بياناتك بعد كده من صفحة حسابك.",
    SignupGoLogin: "المتابعة لتسجيل الدخول",
    SignupStartOver: "إنشاء حساب آخر",
    ErrPasswordRequired: "من فضلك اكتب كلمة المرور.",
    ErrPasswordShort: "كلمة المرور يجب أن تكون ٨ أحرف على الأقل.",
    ErrPasswordWeak: "كلمة المرور لازم تحتوي على حرف ورقم على الأقل.",
    ErrConfirmRequired: "من فضلك أعد كتابة كلمة المرور.",
    ErrConfirmMismatch: "كلمتا المرور غير متطابقتين.",
    ErrAgreeRequired: "من فضلك وافق على شروط الاستخدام أولًا.",
    /* contact page */
    ContactHeroTitle: "اتصل بنا",
    ContactHeroText: "عندك سؤال عن موقع أو زيارة أو حجز؟ ابعت لنا رسالة.",
    ContactCardTitle: "ابعت لنا رسالة",
    ContactCardSub: "املأ البيانات، ونرد عليك على بريدك الإلكتروني.",
    ContactSubjectLabel: "الموضوع",
    ContactMessageLabel: "الرسالة",
    ContactMessageHint: "اكتب لنا ما تحتاجه، وسنرد على البريد الذي تكتبه بالأعلى.",
    ContactSubmit: "جهّز الرسالة",
    ContactNote: "بنقرا كل رسالة هنا وبنرد على البريد اللي تكتبه فوق.",
    ContactDirectLabel: "مفيش تطبيق بريد عندك؟ اكتب لنا على",
    ContactReady: "المفروض يكون تطبيق البريد فتح عندك والرسالة جاهزة للإرسال.",
    ErrSubjectRequired: "من فضلك اكتب الموضوع.",
    ErrSubjectShort: "من فضلك اكتب موضوعًا من ٣ أحرف على الأقل.",
    ErrMessageRequired: "من فضلك اكتب رسالتك.",
    ErrMessageShort: "من فضلك اكتب تفاصيل أكثر، ١٠ أحرف على الأقل.",
    /* accounts, bookings and the admin page */
    MyAccount: "حسابي",
    AuthOffTitle: "الحسابات لسه مش مفعّلة",
    AuthOffText: "قاعدة بيانات الموقع لسه مش موصولة، فالتسجيل والدخول مش شغالين دلوقتي. تصفح المواقع والبحث وصفحة التواصل شغالين عادي.",
    AuthOffBooking: "الحجز لسه مش مفعّل. ابعت لنا رسالة من صفحة التواصل ونرتب الزيارة معاك.",
    ErrAuthCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
    ErrAuthEmailNotConfirmed: "أكّد بريدك الأول: افتح اللينك اللي بعتناه.",
    ErrAuthExists: "فيه حساب بالبريد ده بالفعل. سجّل الدخول بدل كده.",
    ErrAuthRate: "محاولات كثيرة في وقت قصير. استنى دقيقة وحاول تاني.",
    ErrNetwork: "مقدرناش نوصل للسيرفر. اتأكد من الإنترنت وحاول تاني.",
    ErrGeneric: "حصلت مشكلة. حاول تاني.",
    ErrNotAllowed: "مش مسموح لك تعمل ده.",
    ErrNotSignedIn: "سجّل الدخول الأول.",
    ErrBookingSave: "مقدرناش نحفظ الحجز. حاول تاني.",
    SigningIn: "بنسجّل الدخول...",
    CreatingAccount: "بنعمل الحساب...",
    SavingBooking: "بنحفظ...",
    SignupConfirmTitle: "شوف بريدك",
    SignupConfirmLead: "بعتنا لينك تأكيد على البريد اللي كتبته انت، عشان تأكد حسابك بنفسك. افتحه على الجهاز ده وبعدين سجّل الدخول.",
    SignupConfirmGoLogin: "روح لتسجيل الدخول",
    SignupResendAsk: "الرسالة مجتش؟",
    SignupResendLink: "ابعت تاني",
    SignupResent: "بعتناها تاني. بص على بريدك، ولو مش لاقيها بص في مجلد الرسائل غير المرغوب فيها.",
    /* the page the confirmation link lands on */
    ConfirmHeroTitle: "بنأكد بريدك الإلكتروني",
    ConfirmHeroText: "الصفحة دي بتكمّل التسجيل: بتأكّد بريدك، وبعدها بتدخل حسابك.",
    ConfirmCheckingTitle: "بنتأكد من اللينك",
    ConfirmCheckingText: "لحظة واحدة وبنتأكد من بريدك الإلكتروني.",
    ConfirmDoneTitle: "بريدك الإلكتروني اتأكد",
    ConfirmDoneText: "حسابك جاهز وأنت مسجّل الدخول على الجهاز ده. حجوزاتك ومفضلاتك هتمشي معاك من هنا.",
    ConfirmDoneAccount: "روح لحسابي",
    ConfirmDoneHome: "رجوع للموقع",
    ConfirmProblemTitle: "اللينك ده مش شغال",
    ConfirmProblemText: "لينك التأكيد بيشتغل مرة واحدة، وفي نفس المتصفح اللي سجّلت منه. لو فتحته على جهاز تاني، جرّب تسجّل الدخول. ولو لسه، اكتب بريدك ونبعتلك لينك جديد.",
    ConfirmResend: "ابعت لينك جديد",
    ConfirmSending: "بنبعت...",
    ConfirmAgain: "ابعت تاني",
    ConfirmBackToLogin: "رجوع لتسجيل الدخول",
    ConfirmSentTitle: "شوف بريدك",
    ConfirmSentText: "لو البريد ده لسه محتاج تأكيد، رسالة جديدة في السكة. افتح اللينك اللي فيها على الجهاز ده وحسابك يبقى جاهز.",
    ConfirmSpamHint: "الرسالة جاية من بريد الموقع نفسه. لو مش لاقيها بعد دقيقة، بص في مجلد الرسائل غير المرغوب فيها.",
    BookingSignInRequired: "سجّل الدخول عشان تكمّل الحجز. الموضوع دقيقة، وحجزك هيتحفظ في حسابك.",
    BookingSignInLink: "سجّل الدخول أو اعمل حساب",
    FormTimeLabel: "وقت الزيارة",
    FormTimeHint: "الوقت اللي تحب توصل فيه.",
    ErrTimeRequired: "من فضلك اختر الوقت.",
    FormPartySizeLabel: "عدد الزوار",
    FormNotesLabel: "ملاحظات (اختياري)",
    FormNotesHint: "أي حاجة تخصنا نعرفها: مجموعة مدرسية، كرسي متحرك، مرشد.",
    ErrNotesLong: "من فضلك خلي الملاحظات أقل من ٥٠٠ حرف.",
    BookingNote: "كل حجز هنا طلب: بنرد عليك بالتليفون أو البريد للتأكيد. ومفيش أي مبلغ بيتحصّل من الصفحة دي.",
    SuccessTitle: "حجزك محفوظ",
    SuccessLead: "وصلنا طلبك. خلي رقم الحجز اللي تحت معاك: الزيارة بتتأكد لما نرد عليك بالتليفون أو البريد.",
    SuccessSaved: "محفوظ في حسابك.",
    SuccessNotSaved: "محفوظ في الصفحة دي بس: مقدرناش نوصل للسيرفر.",
    SiteBookingTitle: "احجز زيارة للموقع ده",
    SiteBookingLead: "قولنا هتيجي إمتى وكام فرد. بنأكد كل حجز بالتليفون أو البريد.",
    SiteBookingSubmit: "اطلب الزيارة",
    SiteBookingDoneTitle: "حجزك محفوظ",
    SiteBookingDoneText: "ده طلب حجز: الزيارة بتتأكد لما نرد عليك بالتليفون أو البريد.",
    SiteBookingAnother: "احجز زيارة تانية",
    FavoritesSyncNote: "سجّل الدخول عشان مفضلاتك تفضل معاك على أي جهاز.",
    FavSaveFailed: "مقدرناش نحفظ المفضلة. اتأكد من الإنترنت وحاول تاني.",
    AccountSignOut: "تسجيل خروج",
    AccountHeroTitle: "حسابي",
    AccountHeroText: "بياناتك وحجوزاتك والمواقع اللي حفظتها.",
    AccountDetails: "بياناتك",
    AccountNameLabel: "الاسم",
    AccountEmailLabel: "البريد الإلكتروني",
    AccountPhoneLabel: "رقم التليفون",
    AccountMyBookings: "حجوزاتي",
    AccountNoBookings: "مفيش حجوزات لحد الآن.",
    AccountNotSignedIn: "سجّل الدخول عشان تشوف حجوزاتك.",
    AdminHeroTitle: "لوحة التحكم",
    AdminHeroText: "كل اللي بيحصل على رحلات تراثنا في مكان واحد.",
    AdminTabOverview: "نظرة عامة",
    AdminTabBookings: "الحجوزات",
    AdminTabUsers: "الحسابات",
    AdminTabFavourites: "المفضلة",
    AdminTabMessages: "الرسائل",
    AdminTabReviews: "التقييمات",
    AdminTabPhotos: "صور المواقع",
    AdminTabQr: "كروت QR",
    AdminQrLead: "كارت لكل موقع، فيه كود الزائر يمسحه بموبايله فيفتح صفحة الموقع. اطبعهم، قصّهم، وحط كارت عند كل موقع.",
    AdminQrOpen: "افتح الكروت للطباعة",
    AdminQrStep1: "اطبع الورقة على ورق A4، ملوّن أو أبيض وأسود.",
    AdminQrStep2: "قصّ على الخط المنقّط: أربع كروت في الصفحة.",
    AdminQrStep3: "حط الكارت عند الموقع، والزائر يمسحه فيفتح الصفحة.",
    QrHeroTitle: "كروت QR للمواقع",
    QrHeroText: "كارت لكل موقع. اطبعه، قصّه، والزائر يمسح الكود فيفتح صفحة الموقع على موبايله.",
    QrPrintAll: "اطبع الكروت",
    QrPrintOne: "اطبع الكارت ده",
    QrWithPhotos: "اطبع مع الصور",
    QrCount: "{count} كارت، أربعة في ورقة A4",
    QrHelp: "أربع كروت في ورقة A4، والخط المنقّط للقص. والزرار اللي على الكارت بيطبع الكارت ده لوحده.",
    AdminPhotosLead: "كل موقع له صورة. ارفع صورة انت صورتها وهي تحل محل الصورة الأصلية في صفحة الموقع والكروت وشكل اللينك لما ينتشر.",
    AdminPhotoYour: "صورتك",
    AdminPhotoBuiltin: "الصورة الأصلية",
    AdminPhotoUpload: "ارفع صورة",
    AdminPhotoChange: "غيّر الصورة",
    AdminPhotoReset: "رجّع الصورة الأصلية",
    AdminPhotoResetConfirm: "ترجّع الصورة الأصلية؟ الصورة اللي رفعتها هتتحذف.",
    AdminPhotoWorking: "بصغّر الصورة وبرفعها...",
    AdminPhotoSaved: "الصورة بقت على الموقع.",
    AdminPhotoResetDone: "رجعت الصورة الأصلية.",
    AdminPhotoBadFile: "الملف ده مش صورة المتصفح يقدر يفتحها. جرّب JPG أو PNG.",
    AdminPhotoHint: "JPG أو PNG، من موبايلك أو الكمبيوتر. بتتصغّر لـ1600 بكسل قبل الرفع.",
    AdminReviewNone: "لسه محدش كتب تقييم.",
    AdminReviewApprove: "موافقة",
    AdminReviewHide: "إخفاء",
    AdminReviewDelete: "حذف",
    AdminReviewDeleteConfirm: "تحذف التقييم ده نهائي؟",
    AdminReviewApproved: "التقييم بقى على الموقع.",
    AdminReviewHiddenMsg: "التقييم اتخفي.",
    AdminReviewDeleted: "التقييم اتحذف.",
    AdminReviewFilterPending: "مستني",
    AdminReviewFilterApproved: "على الموقع",
    AdminReviewFilterHidden: "مخفي",
    AdminReviewOnSite: "على",
    AdminTourPhotoUpload: "ارفع صورة",
    AdminTourPhotoUploading: "بصغّرها وبرفعها...",
    AdminTourPhotoUploaded: "اترفعت. احفظ الجولة عشان تفضل.",
    StatusReviewPending: "مستني",
    StatusReviewApproved: "على الموقع",
    StatusReviewHidden: "مخفي",
    AdminTourMapTitle: "نقطة التجمع على الخريطة",
    AdminTourLat: "خط العرض",
    AdminTourLng: "خط الطول",
    AdminTourCoordsHint: "اختياري. لو سبتهم فاضيين، الخريطة بتعرض أول موقع في الجولة.",
    AdminRefresh: "تحديث",
    AdminStatToday: "حجوزات النهاردة",
    AdminStatWeek: "حجوزات آخر ٧ أيام",
    AdminStatPending: "في انتظار التأكيد",
    AdminStatConfirmed: "مؤكد",
    AdminStatUsers: "حسابات مسجلة",
    AdminStatMessages: "رسائل جديدة",
    AdminTopSites: "أكتر المواقع حجزًا",
    AdminTopSaved: "أكتر المواقع حفظًا",
    AdminNoData: "لسه مفيش حاجة.",
    AdminFilterStatus: "الحالة",
    AdminFilterAll: "الكل",
    AdminFilterFrom: "الزيارة من",
    AdminFilterTo: "الزيارة إلى",
    AdminFilterClear: "امسح الفلاتر",
    AdminFilterNew: "الجديدة بس",
    AdminFilterDone: "اللي خلصت بس",
    AdminShow: "اعرض",
    AdminShowing: "{count} من {total}",
    AdminUsersName: "الاسم",
    AdminUsersEmail: "البريد",
    AdminUsersPhone: "التليفون",
    AdminUsersJoined: "سجّل في",
    AdminUsersBookings: "الحجوزات",
    AdminFavTotal: "{count} حفظة",
    AdminMessagesEmpty: "مفيش رسائل لحد الآن.",
    AdminMessageMarkDone: "تم الرد",
    AdminMessageMarkNew: "رجّعها جديدة",
    AdminLoading: "بنجهّز...",
    ContactSaved: "رسالتك وصلت. هنرد عليك على البريد.",
    ContactSending: "بنبعت...",
    ErrMessageSave: "مقدرناش نبعت رسالتك. حاول تاني أو اكتب لنا على العنوان اللي تحت.",
    AdminOnly: "الصفحة دي لصاحب الموقع. سجّل الدخول بحساب المالك عشان تشوف الحجوزات.",
    AdminNotAdmin: "الحساب ده مش حساب صاحب الموقع، فمش بيقدر يشوف كل الحجوزات.",
    AdminCount: "{count} حجز",
    AdminEmpty: "مفيش حجوزات لحد الآن.",
    AdminSearchPlaceholder: "ابحث بالاسم أو التليفون أو رقم الحجز أو الموقع",
    AdminStatus: "الحالة",
    AdminReference: "رقم الحجز",
    AdminCreated: "تاريخ الطلب",
    AdminVisit: "الزيارة",
    AdminParty: "الزوار",
    AdminContact: "التواصل",
    AdminNotes: "ملاحظات",
    AdminTotal: "الإجمالي",
    AdminSite: "الموقع",
    StatusPending: "في انتظار التأكيد",
    StatusConfirmed: "مؤكد",
    StatusCancelled: "ملغي",
    AdminStatusChanged: "تم تحديث الحالة.",
    AdminLoadFailed: "مقدرناش نحمّل الحجوزات.",
    /* tours */
    NavTours: "الجولات",
    ToursHeroTitle: "جولات بمرشد",
    ToursHeroText: "جولات بمواعيد ومرشد من رحلات تراثنا. اختار اليوم واحجز مكانك.",
    ToursLead: "كل جولة تحت فيها مواعيدها وعدد أماكن محدد. المكان بيتحجز بمجرد ما تطلب.",
    ShareTitle: "شارك الصفحة",
    ShareWhatsApp: "واتساب",
    ShareFacebook: "فيسبوك",
    ShareCopy: "انسخ اللينك",
    ShareCopied: "اللينك اتنسخ",
    ToursLoading: "بنجهّز الجولات...",
    ToursFailed: "مقدرناش نحمّل الجولات. جرّب تاني بعد لحظة.",
    ToursEmptyTitle: "مفيش جولات معروضة لحد الآن",
    ToursEmptyText: "أول ما تتنشر جولات جديدة هتظهر هنا.",
    TourDuration: "{count} دقيقة",
    TourDurationShort: "{count} دقيقة",
    TourDurationLabel: "المدة",
    TourPerPerson: "للفرد",
    TourPerPersonEgyptian: "للفرد المصري",
    TourPerPersonForeignLabel: "للفرد الأجنبي",
    TourPerPersonForeign: "الأجنبي: {price}",
    TourMinSeatsLabel: "الحد الأدنى",
    TourMinSeatsValue: "{count} أفراد",
    TourMinShort: "حد أدنى {count}",
    TourMinRule: "الجولة دي بتتم لما عدد الحاجزين يوصل {count} على الأقل. لو العدد ما وصلش قبل يوم الجولة، بنلغيها وبنبلّغ كل اللي حجز.",
    TourMinMore: "فاضل {count} على الحد الأدنى في اليوم ده.",
    TourMinReached: "اليوم ده وصل الحد الأدنى.",
    TourVisitorType: "مصري ولا أجنبي؟",
    TourVisitorEgyptian: "مصري",
    TourVisitorForeign: "أجنبي",
    TourVisitorHint: "تذاكر المواقع أغلى لغير المصريين، فسعر المكان بيتحدد حسب اختيارك.",
    TourSeatsLeft: "فاضل {count} مكان",
    TourOneSeatLeft: "فاضل مكان واحد",
    TourSoldOut: "الأماكن خلصت",
    TourNextDate: "أقرب ميعاد",
    TourNoDates: "مفيش مواعيد معلنة لحد الآن",
    TourSeeDates: "شوف المواعيد",
    TourBack: "كل الجولات",
    TourAbout: "عن الجولة",
    TourIncluded: "إيه اللي شامل",
    TourMeeting: "مكان التجمع",
    TourCovers: "المواقع اللي في الجولة",
    TourDatesTitle: "المواعيد",
    TourDatesLead: "اختار اليوم اللي يناسبك. مكانك بيتحجز بمجرد الطلب، وإحنا بنأكد الحجز بعدها.",
    TourDatesEmpty: "مفيش مواعيد مفتوحة للحجز دلوقتي. ارجع لنا قريب.",
    TourBookTitle: "احجز الجولة",
    TourChooseDate: "اختار اليوم",
    TourParty: "عدد الأماكن",
    TourPartyHint: "من 1 لـ10 أماكن في الحجز الواحد.",
    TourTotal: "الإجمالي",
    TourSubmit: "اطلب الأماكن دي",
    TourBookingNote: "إحنا بنأكد كل حجز بالتليفون أو البريد. مفيش أي دفع على الصفحة دي.",
    TourBookingDoneTitle: "الأماكن محجوزة",
    TourBookingDoneText: "طلبك وصل، وهنأكده بالتليفون أو البريد. احتفظ برقم الحجز.",
    TourBookingAgain: "احجز ميعاد تاني",
    TourSignInRequired: "سجّل الدخول عشان تحجز مكان في الجولة دي.",
    TourLoading: "بنجهّز الجولة...",
    TourNotFound: "الجولة مش موجودة",
    TourNotFoundText: "الصفحة دي محتاجة جولة من القائمة. ارجع لصفحة الجولات واختار واحدة.",
    TourSaving: "بنبعت...",
    ErrTourFull: "الأماكن دي اتحجزت قبل ما تخلص. اختار ميعاد تاني أو أماكن أقل.",
    ErrSessionClosed: "الميعاد ده مقفول للحجز. اختار ميعاد تاني.",
    ErrSessionGone: "الميعاد ده مش موجود على الموقع خلاص. اعمل تحديث للصفحة.",
    ErrTourGone: "الجولة دي مش موجودة على الموقع خلاص.",
    ErrSeatsRange: "اختار من 1 لـ10 أماكن.",
    ErrTourSave: "مقدرناش نبعت طلبك. جرّب تاني.",
    SummaryTour: "الجولة",
    AdminTabTours: "الجولات",
    AdminTourNew: "جولة جديدة",
    AdminTourEdit: "تعديل",
    AdminTourDelete: "حذف",
    AdminTourDeleteConfirm: "تحذف الجولة دي وكل مواعيدها؟ الحجوزات اللي اتعملت هتفضل في قائمة الحجوزات.",
    AdminTourSaved: "الجولة اتحفظت.",
    AdminTourDeleted: "الجولة اتحذفت.",
    AdminTourTitleEn: "الاسم (إنجليزي)",
    AdminTourTitleAr: "الاسم (عربي)",
    AdminTourSummary: "وصف قصير",
    AdminTourDescription: "الوصف",
    AdminTourSites: "المواقع اللي في الجولة",
    AdminTourSitesHint: "اختار موقع أو أكتر. هيظهروا في صفحة الجولة.",
    AdminTourDuration: "المدة (بالدقايق)",
    AdminTourPrice: "السعر للفرد (مصري)",
    AdminTourPriceHint: "اللي بيدفعه الزائر المصري، بالعملة اللي تختارها.",
    AdminTourPriceForeign: "السعر للفرد (أجنبي)",
    AdminTourPriceForeignHint: "اللي بيدفعه الزائر غير المصري. سيبه فاضي لو الكل هيدفع السعر المصري.",
    AdminTourMinSeats: "الحد الأدنى للتنفيذ (أفراد)",
    AdminTourMinSeatsHint: "الجولة بتتم لما عدد الحاجزين يوصل كذا. سيبه فاضي لو مفيش حد أدنى.",
    AdminTourMinFlag: "تحت الحد الأدنى: {taken} من {min}",
    AdminTierEgyptian: "سعر مصري",
    AdminTierForeign: "سعر أجنبي",
    AdminTourCurrency: "العملة",
    AdminTourMeeting: "مكان التجمع",
    AdminTourIncluded: "إيه اللي شامل",
    AdminTourIncludedHint: "بند في كل سطر.",
    AdminTourPhoto: "الصورة",
    AdminTourPhotoNone: "من غير صورة",
    AdminTourPhotoHint: "ارفع صورة من موبايلك، أو اختار صورة من صور المواقع، أو الصق لينك لصورة عندك.",
    AdminTourStatus: "الظهور",
    AdminTourStatusPublished: "معروضة على الموقع",
    AdminTourStatusDraft: "مسودة، مخفية",
    AdminTourStatusArchived: "مؤرشفة، مخفية",
    AdminTourSlug: "اسم اللينك",
    AdminTourSlugHint: "بيستخدم في عنوان صفحة الجولة: حروف وأرقام وشرطات.",
    AdminTourSave: "احفظ الجولة",
    AdminTourCancel: "إلغاء",
    AdminTourNone: "مفيش جولات لحد الآن. اعمل أول واحدة.",
    AdminTourSessions: "المواعيد والأماكن",
    AdminTourSessionDate: "اليوم",
    AdminTourSessionTime: "وقت البدء",
    AdminTourSessionSeats: "الأماكن",
    AdminTourSessionAdd: "ضيف الميعاد ده",
    AdminTourSessionBooked: "محجوز {taken} من {total}",
    AdminTourSessionSaved: "الميعاد اتحفظ.",
    AdminTourSessionGone: "الميعاد اتحذف.",
    AdminTourSessionSeatsHint: "من 1 لـ200 مكان.",
    AdminTourSessionFull: "الأماكن خلصت",
    AdminTourSessionOpen: "افتح الحجز",
    AdminTourSessionClosed: "أقفل الحجز",
    AdminTourSessionStatusClosed: "مقفول",
    AdminTourSessionStatusOpen: "مفتوح للحجز",
    AdminTourSessionDelete: "احذف الميعاد",
    AdminTourSessionDeleteConfirm: "تحذف الميعاد ده؟ الحجوزات اللي اتعملت هتفضل في قائمة الحجوزات.",
    AdminTourBookings: "مين حجز",
    AdminTourNoBookings: "محدش حجز في الميعاد ده لحد الآن.",
    AdminTourOpenFirst: "احفظ الجولة الأول، وبعدها ضيف مواعيدها.",
    AdminTourRequired: "محتاج اسم بالإنجليزي واسم لينك.",
    AdminTourSaveFailed: "مقدرناش نحفظ الجولة.",
    AdminTourLangHint: "العربي اختياري: لو سيبته فاضي هيظهر النص الإنجليزي.",
    AdminTourSummaryHint: "سطر أو اتنين. بيظهروا في صفحة الجولات.",
    AdminTourSummaryAr: "وصف قصير (عربي)",
    AdminTourDescriptionAr: "الوصف (عربي)",
    AdminTourMeetingAr: "مكان التجمع (عربي)",
    AdminTourIncludedAr: "إيه اللي شامل (عربي)",
    AdminTourUpcoming: "{count} مواعيد مفتوحة",
    AdminTourNoUpcoming: "مفيش مواعيد مفتوحة",
    AdminTourSeatsTaken: "{count} محجوز",
    AdminKindTour: "جولة",
    AdminKindSite: "زيارة موقع",
    NavMap: "الخريطة",
    MapTitle: "خريطة مواقع التراث",
    MapLead: "الـ٢٦ موقع على خريطة واحدة. دوس على الدبوس تشوف المكان، وبعدها دوس على الكارت تفتح صفحته.",
    MapFilterLabel: "اختار محافظة",
    MapAll: "كل المواقع",
    MapSites: "موقع",
    MapListTitle: "المواقع اللي على الخريطة",
    MapOpenSite: "افتح صفحة الموقع",
    MapFailed: "الخريطة مافتحتش، وقائمة المواقع لسه تحت.",
    MapCta: "شوف الـ٢٦ موقع على الخريطة",
  }
};

/* ---------- saved language and theme ---------- */

var LANG_KEY = "lang";
var THEME_KEY = "theme";

/* localStorage can be blocked, and some browsers refuse it on file:// pages,
   so every read and write is guarded and the page keeps working without it. */
function readStore(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    /* nothing to do: the choice simply is not remembered */
  }
}

var currentLang = readStore(LANG_KEY) === "ar" ? "ar" : "en";

/* the search box and the two menus on the sites grid; declared here because
   the first language pass already reads them */
var filters = { query: "", governorate: "", type: "" };

/* the two-state language switch: two radios under the EN / AR labels */
var langInputs = document.querySelectorAll(".lang-switch input[name='lang']");
var toggleBtn = document.getElementById("darkToggle");
var body = document.body;

function t(key) {
  if (translate[currentLang] && translate[currentLang][key]) {
    return translate[currentLang][key];
  }
  return key;
}

/* the other scripts on the page (auth, booking, the data layer) read the
   dictionary through this, so a message never comes out in the wrong language */
window.RahlatI18n = {
  t: t,
  lang: function () {
    return currentLang;
  },
  dict: function () {
    return translate[currentLang] || {};
  }
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ---------- the soft preview behind every photo ----------
   JS/image-placeholders.js holds a 40px wide, blurred copy of each photo as a
   data URI, so it costs no request. It is painted behind the <img>, which is
   transparent until the real file paints: a photo then arrives as a soft shape
   that sharpens, instead of an empty box that fills in all at once. */

function placeholderFor(src) {
  var map = window.IMAGE_PLACEHOLDERS;
  if (!map || !src) {
    return "";
  }
  return map[String(src).replace(/^\.\//, "")] || "";
}

function applyPlaceholders(scope) {
  var root = scope || document;
  if (!root.querySelectorAll) {
    return;
  }
  root.querySelectorAll("img").forEach(function (img) {
    var src = img.getAttribute("src") || "";
    /* the gallery and the lightbox swap their photo in place, so the preview
       follows the src rather than being set once */
    if (img.getAttribute("data-lqip-src") === src) {
      return;
    }
    img.setAttribute("data-lqip-src", src);
    var data = placeholderFor(src);
    if (data) {
      img.style.backgroundImage = "url(" + data + ")";
      img.setAttribute("data-lqip", "on");
    } else {
      img.style.backgroundImage = "";
      img.removeAttribute("data-lqip");
    }
  });
}

/* JS/site.js and JS/favorites.js build photos of their own */
window.RahlatImages = { apply: applyPlaceholders, placeholderFor: placeholderFor };

/* ---------- favorites ----------
   Signed out, favourites live in this browser. Signed in, they live in the
   account, so the same list follows the visitor from one device to the next.
   The browser copy stays as the guest list and as a fast first paint. */

var FAV_KEY = "rahlat:favorites";
var FAV_CACHE_PREFIX = "rahlat:favorites:";
var backend = window.RahlatBackend || null;
var accountUser = null;
var favList = [];

function cleanList(list) {
  if (!Array.isArray(list)) {
    return [];
  }
  return list.filter(function (slug) {
    return typeof slug === "string" && slug;
  });
}

function readList(key) {
  if (!key) {
    return [];
  }
  try {
    return cleanList(JSON.parse(localStorage.getItem(key) || "[]"));
  } catch (error) {
    return [];
  }
}

function writeList(key, list) {
  if (!key) {
    return false;
  }
  try {
    localStorage.setItem(key, JSON.stringify(list));
    return true;
  } catch (error) {
    return false;
  }
}

function cacheKey() {
  return accountUser ? FAV_CACHE_PREFIX + accountUser.id : "";
}

function rememberFavorites() {
  writeList(accountUser ? cacheKey() : FAV_KEY, favList);
}

function paintFavorites(slug) {
  document.dispatchEvent(new CustomEvent("rahlat:favorites", {
    detail: { slug: slug || "", list: favList.slice() }
  }));
}

function isFavorite(slug) {
  return favList.indexOf(slug) !== -1;
}

/* saving a site is one click both ways: on saves it, off removes it */
function setFavorite(slug, on) {
  var list = favList.slice();
  var at = list.indexOf(slug);
  var changed = false;

  if (on && at === -1) {
    list.push(slug);
    changed = true;
  } else if (!on && at !== -1) {
    list.splice(at, 1);
    changed = true;
  }

  favList = list;
  rememberFavorites();
  paintFavorites(slug);

  if (!changed || !accountUser || !backend) {
    return favList;
  }

  /* the account copy is written in the background; if it cannot be reached
     the heart goes back to what is really saved and the visitor is told */
  var call = on ? backend.favourites.add(slug) : backend.favourites.remove(slug);
  call.then(function (res) {
    if (!res || res.ok) {
      return;
    }
    var back = favList.slice();
    var at2 = back.indexOf(slug);
    if (on && at2 !== -1) {
      back.splice(at2, 1);
    } else if (!on && at2 === -1) {
      back.push(slug);
    }
    favList = back;
    rememberFavorites();
    paintFavorites(slug);
    toast(t("FavSaveFailed"));
  });

  return favList;
}

/* site.html and favorites.html read the same store through this */
window.RahlatFavorites = {
  list: function () {
    return favList.slice();
  },
  has: isFavorite,
  set: setFavorite,
  toggle: function (slug) {
    return setFavorite(slug, !isFavorite(slug));
  }
};

function favLabel(slug) {
  return t(isFavorite(slug) ? "RemoveFromFavorites" : "SaveToFavorites");
}

/* the small number next to the Favorites link in the bar */
function updateFavCount() {
  var count = favList.length;
  document.querySelectorAll("[data-fav-count]").forEach(function (badge) {
    badge.textContent = String(count);
    badge.hidden = count === 0;
  });
  document.querySelectorAll("[data-fav-link]").forEach(function (link) {
    link.setAttribute("aria-label", t("Favorites") + " (" + count + ")");
  });
}

/* ---------- the account: the bar button, the account's favourites and the
   small message strip ---------- */

/* a short message at the bottom of the page, for the things the visitor needs
   to know right away: a save that failed, a status that changed */
function toast(message) {
  if (!message) {
    return;
  }
  var host = document.getElementById("rahlatToast");
  if (!host) {
    host = document.createElement("div");
    host.id = "rahlatToast";
    host.className = "toast-host";
    host.setAttribute("role", "status");
    host.setAttribute("aria-live", "polite");
    document.body.appendChild(host);
  }
  var item = document.createElement("p");
  item.className = "toast-item";
  item.textContent = message;
  host.appendChild(item);
  window.setTimeout(function () {
    item.classList.add("toast-item--out");
    window.setTimeout(function () {
      item.remove();
    }, 400);
  }, 5000);
}

window.RahlatToast = toast;

/* signed in, the bar button opens the account page instead of the sign-in
   page; the label is painted here because it changes with the session */
function paintAccountNav() {
  document.querySelectorAll("[data-nav-account]").forEach(function (link) {
    if (accountUser) {
      link.setAttribute("href", "account.html");
      link.removeAttribute("data-translate");
      link.textContent = t("MyAccount");
      link.classList.add("is-account");
    } else {
      link.setAttribute("href", "login.html");
      link.setAttribute("data-translate", "Login");
      link.textContent = t("Login");
      link.classList.remove("is-account");
    }
  });
}

/* the favourites of the account: the guest hearts are moved into the account
   the first time it signs in here, then the account list is the truth */
function pullAccountFavorites() {
  var guest = readList(FAV_KEY);
  var chain = Promise.resolve();

  if (guest.length) {
    chain = chain.then(function () {
      return backend.favourites.addMany(guest);
    }).then(function (res) {
      if (res && res.ok) {
        writeList(FAV_KEY, []);
      }
    });
  }

  return chain.then(function () {
    return backend.favourites.list();
  }).then(function (res) {
    if (!res || !res.ok) {
      return;
    }
    favList = cleanList(res.data);
    rememberFavorites();
    paintFavorites();
  });
}

function onAccount(snapshot) {
  var user = snapshot && snapshot.user ? snapshot.user : null;
  var before = accountUser ? accountUser.id : "";
  var now = user ? user.id : "";
  accountUser = user;

  if (before !== now) {
    favList = readList(now ? cacheKey() : FAV_KEY);
    paintFavorites();
    if (now) {
      pullAccountFavorites();
    }
  }

  paintAccountNav();
}

favList = readList(FAV_KEY);
paintFavorites();
paintAccountNav();

if (backend) {
  backend.onChange(onAccount);
}

document.addEventListener("rahlat:lang", paintAccountNav);

/* ---------- heritage site cards, built from JS/sites.js ---------- */

/* governorate and type are short keys in JS/sites.js and are read from the
   dictionary here, so both languages stay in one place */
function labelFor(prefix, key, lang) {
  if (!key) {
    return "";
  }
  var dict = translate[lang || currentLang] || {};
  var name = prefix + key.charAt(0).toUpperCase() + key.slice(1);
  return typeof dict[name] === "string" ? dict[name] : key;
}

function governorateLabel(site) {
  return labelFor("Gov", site.governorate);
}

function typeLabel(site) {
  return labelFor("Type", site.type);
}

/* the heart is drawn here rather than borrowed from the icon font: the font
   swaps every <i> for an <svg> at load, so a filled state has to come from CSS */
var HEART_SVG = '<svg class="heart-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
  '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>' +
  '</svg>';

function siteCardHtml(site) {
  var url = "site.html?slug=" + encodeURIComponent(site.slug);
  var name = escapeHtml(site.name[currentLang]);
  var summary = escapeHtml(site.summary[currentLang]);
  var saved = isFavorite(site.slug);
  var label = escapeHtml(favLabel(site.slug));
  var meta = escapeHtml(typeLabel(site) + " · " + governorateLabel(site));

  return '<div class="col-12 col-md-6 col-lg-4 mb-5 d-flex justify-content-center">' +
      '<article class="card">' +
        '<div class="card-body">' +
          '<div class="card-media-wrap">' +
            '<a class="card-media" href="' + url + '">' +
              '<img src="' + site.image + '" class="card-img-top" alt="' + name + '" title="' + name + '" loading="lazy">' +
            '</a>' +
            '<button type="button" class="card-fav" data-fav-slug="' + escapeHtml(site.slug) + '"' +
              ' aria-pressed="' + (saved ? "true" : "false") + '" aria-label="' + label + '" title="' + label + '">' +
              HEART_SVG +
            '</button>' +
          '</div>' +
          '<p class="card-meta">' + meta + '</p>' +
          '<span class="card-rating" data-rating-site="' + escapeHtml(site.slug) + '" hidden></span>' +
          '<h4><a class="card-title-link" href="' + url + '">' + name + '</a></h4>' +
          '<div class="card-desc"><p>' + summary + '</p></div>' +
        '</div>' +
        '<div class="button-two d-flex justify-content-between">' +
          '<a href="' + url + '" class="btn btn-primary" data-translate="Readmore">' + escapeHtml(t("Readmore")) + '</a>' +
          '<a href="booking.html?site=' + encodeURIComponent(site.slug) + '" class="btn btn-outline-warning" data-translate="Booknow">' +
            escapeHtml(t("Booknow")) + '</a>' +
        '</div>' +
      '</article>' +
    '</div>';
}

/* the average on a card comes from the reviews the owner has approved; the
   block itself lives in JS/reviews.js, which announces the numbers when they
   arrive, so this only has to fill them in */
function paintCardRatings() {
  var reviews = window.RahlatReviews;
  if (!reviews) {
    return;
  }
  document.querySelectorAll("[data-rating-site]").forEach(function (node) {
    var line = reviews.ratingLine("site", node.getAttribute("data-rating-site"));
    node.textContent = line;
    node.hidden = !line;
  });
}

document.addEventListener("rahlat:reviews-summary", paintCardRatings);

function renderSiteCards(list) {
  var grid = document.getElementById("siteGrid");
  if (!grid || !Array.isArray(window.SITES)) {
    return;
  }
  var sites = Array.isArray(list) ? list : window.SITES;
  var html = "";
  sites.forEach(function (site) {
    html += siteCardHtml(site);
  });
  grid.innerHTML = html;
  applyPlaceholders(grid);
  paintCardRatings();
  updateFavCount();
  /* a search rebuilds the grid on every keystroke, so those cards are shown
     straight away; the fade-up belongs to the first pass down the page */
  if (!filters.query && !filters.governorate && !filters.type) {
    revealTargets(grid);
  }
}

/* ---------- the strip of numbers under the hero (index.html) ----------
   the figures are counted from JS/sites.js, so they cannot drift from the
   twelve entries the rest of the page is built from */

function setStatValue(key, value) {
  var node = document.querySelector('[data-stat="' + key + '"]');
  if (node) {
    node.textContent = String(value);
  }
}

function renderStats() {
  if (!document.getElementById("siteStats") || !Array.isArray(window.SITES)) {
    return;
  }
  var sites = window.SITES;
  var governorates = {};
  sites.forEach(function (site) {
    if (site.governorate) {
      governorates[site.governorate] = true;
    }
  });
  var withHours = sites.filter(function (site) {
    return site.hours && site.hours.seasons && site.prices;
  }).length;

  setStatValue("sites", sites.length);
  setStatValue("governorates", Object.keys(governorates).length);
  setStatValue("hours", withHours);

  /* this caption carries the total, so it is written here rather than in the
     page: the dictionary has a {total} placeholder */
  var caption = document.querySelector('[data-stat-caption="hours"]');
  if (caption) {
    caption.textContent = t("StatsHours").replace("{total}", String(sites.length));
  }
}

/* ---------- the three featured sites that lead the homepage ----------
   the order comes from window.FEATURED_SITES in JS/sites.js; if a slug is
   missing the list is filled from the top of the data file instead */

function featuredSites() {
  var sites = Array.isArray(window.SITES) ? window.SITES : [];
  var wanted = Array.isArray(window.FEATURED_SITES) ? window.FEATURED_SITES : [];
  var picked = [];

  wanted.forEach(function (slug) {
    sites.forEach(function (site) {
      if (site.slug === slug && picked.indexOf(site) === -1) {
        picked.push(site);
      }
    });
  });
  sites.forEach(function (site) {
    if (picked.length < 3 && picked.indexOf(site) === -1) {
      picked.push(site);
    }
  });
  return picked.slice(0, 3);
}

function featuredCardHtml(site) {
  var url = "site.html?slug=" + encodeURIComponent(site.slug);
  var name = escapeHtml(site.name[currentLang]);
  var summary = escapeHtml(site.summary[currentLang]);
  var saved = isFavorite(site.slug);
  var label = escapeHtml(favLabel(site.slug));
  var meta = escapeHtml(typeLabel(site) + " · " + governorateLabel(site));

  return '<article class="featured-card">' +
      '<div class="featured-media">' +
        '<a href="' + url + '" tabindex="-1" aria-hidden="true">' +
          '<img src="' + escapeHtml(site.image) + '" alt="" loading="lazy">' +
        '</a>' +
        '<button type="button" class="card-fav" data-fav-slug="' + escapeHtml(site.slug) + '"' +
          ' aria-pressed="' + (saved ? "true" : "false") + '" aria-label="' + label + '" title="' + label + '">' +
          HEART_SVG +
        '</button>' +
      '</div>' +
      '<div class="featured-body">' +
        '<p class="featured-kicker">' + meta + '</p>' +
        '<span class="card-rating" data-rating-site="' + escapeHtml(site.slug) + '" hidden></span>' +
        '<h3><a href="' + url + '">' + name + '</a></h3>' +
        '<p class="featured-text">' + summary + '</p>' +
        '<a class="featured-link" href="' + url + '">' + escapeHtml(t("Readmore")) +
          ' <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>' +
      '</div>' +
    '</article>';
}

function renderFeatured() {
  var grid = document.getElementById("featuredGrid");
  if (!grid) {
    return;
  }
  grid.innerHTML = featuredSites().map(featuredCardHtml).join("");
  applyPlaceholders(grid);
  revealTargets(grid);
}

/* ---------- the fade-up as a block comes into view ----------
   the class is added here, never in the page, so a page still shows every
   block when the script does not run, and nothing moves for a reader who
   asked for reduced motion */

var REVEAL_SELECTOR = ".card, .featured-card, .site-card, .stats-cell, .section-head, .timeline-item";
var revealObserver = null;

function reduceMotion() {
  return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

function initReveal() {
  if (revealObserver || reduceMotion() || !("IntersectionObserver" in window)) {
    return;
  }
  revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) {
        return;
      }
      var element = entry.target;
      element.classList.add("is-in");
      revealObserver.unobserve(element);
      /* the element goes back to its own styles once it has arrived, so the
         card keeps its own hover timing */
      window.setTimeout(function () {
        element.classList.remove("reveal", "is-in");
        element.style.transitionDelay = "";
      }, 900);
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
}

function revealTargets(scope) {
  if (!revealObserver) {
    return;
  }
  (scope || document).querySelectorAll(REVEAL_SELECTOR).forEach(function (element, index) {
    if (element.hasAttribute("data-reveal")) {
      return;
    }
    element.setAttribute("data-reveal", "on");
    element.classList.add("reveal");
    element.style.transitionDelay = Math.min(index, 5) * 55 + "ms";
    revealObserver.observe(element);
  });
}

/* ---------- the map: a link in the bar and a way in from the sites grid ----------
   The map itself is map.html. Every page carries the same bar, so the seventh
   link is written here once instead of in fifteen files, and the Explore page
   gets its own button above the cards. Both are in place before the first
   language pass below, so the labels are translated like every other one. */

function injectMapLink() {
  var nav = document.querySelector(".nav-island .navbar-nav");
  if (!nav) {
    return;
  }
  var link = nav.querySelector("[data-nav-map]");
  if (!link) {
    var item = document.createElement("li");
    item.className = "nav-item";
    item.innerHTML = '<a class="nav-link" href="map.html" data-nav-map>' +
      '<i class="fa-solid fa-map nav-link__icon" aria-hidden="true"></i>' +
      '<span class="nav-link__label" data-translate="NavMap">' + escapeHtml(t("NavMap")) + '</span>' +
      '</a>';
    var explore = nav.querySelector('a[href="index.html#sites"]');
    var anchor = explore ? explore.parentNode : nav.firstElementChild;
    if (anchor && anchor.parentNode === nav) {
      nav.insertBefore(item, anchor.nextSibling);
    } else {
      nav.appendChild(item);
    }
    link = item.querySelector("a");
  }
  if (!link) {
    return;
  }
  /* the map page has the link in its own markup; everywhere else it is added
     here, and the page it is on decides whether it is the current one */
  var onMap = /map\.html$/.test(window.location.pathname);
  if (onMap) {
    nav.querySelectorAll(".nav-link").forEach(function (el) {
      el.classList.remove("active");
      el.removeAttribute("aria-current");
    });
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
}

function injectMapCta() {
  var section = document.getElementById("sites");
  if (!section || document.querySelector("[data-map-cta]")) {
    return;
  }
  var title = section.querySelector(".main-title");
  var host = document.createElement("div");
  host.className = "text-center mb-4";
  host.setAttribute("data-map-cta", "");
  host.innerHTML = '<a class="btn btn-primary rounded-pill main-btn" href="map.html">' +
    '<i class="fa-solid fa-map-location-dot" aria-hidden="true"></i> ' +
    '<span data-translate="MapCta">' + escapeHtml(t("MapCta")) + '</span></a>';
  if (title && title.parentNode) {
    title.parentNode.insertBefore(host, title.nextSibling);
  } else {
    section.insertBefore(host, section.firstChild);
  }
}

injectMapLink();
injectMapCta();

/* ---------- language ---------- */

function setLang(lang) {
  currentLang = lang === "ar" ? "ar" : "en";

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  /* cards and every other block built from the data file come first, so the
     translation pass below also covers the buttons inside them */
  fillFilterOptions();
  applyFilters();
  renderStats();
  renderFeatured();

  document.querySelectorAll("[data-translate]").forEach(function (element) {
    var key = element.getAttribute("data-translate");
    var value = translate[currentLang][key];
    if (typeof value === "string") {
      element.textContent = value;
    }
  });

  document.querySelectorAll("[data-translate-aria]").forEach(function (element) {
    var key = element.getAttribute("data-translate-aria");
    element.setAttribute("aria-label", translate[currentLang][key] || key);
  });

  document.querySelectorAll("[data-translate-placeholder]").forEach(function (element) {
    var key = element.getAttribute("data-translate-placeholder");
    element.setAttribute("placeholder", translate[currentLang][key] || key);
  });

  langInputs.forEach(function (input) {
    input.checked = input.value === currentLang;
  });

  document.dispatchEvent(new CustomEvent("rahlat:lang", { detail: { lang: currentLang } }));
}

function setTheme(isDark) {
  body.classList.toggle("dark-mode", isDark);
  if (toggleBtn) {
    /* the switch shows the sun when the dark theme is on */
    toggleBtn.checked = isDark;
  }
}

langInputs.forEach(function (input) {
  input.addEventListener("change", function () {
    if (!input.checked) {
      return;
    }
    writeStore(LANG_KEY, input.value);
    setLang(input.value);
  });
});

if (toggleBtn) {
  toggleBtn.addEventListener("change", function () {
    setTheme(toggleBtn.checked);
    writeStore(THEME_KEY, toggleBtn.checked ? "dark" : "light");
  });
}

/* restore both choices on every page, index.html included */
setTheme(readStore(THEME_KEY) === "dark");
setLang(currentLang);

/* ---------- mobile menu: the dimmed page, Escape and the open/close label ----------
   the open and close motion is Bootstrap's collapse; this only adds the things a
   dropdown needs to feel finished: the scrim, Escape, and a label that says what
   the button will do next */

var navPanel = document.getElementById("main");
var navBurger = document.querySelector(".nav-burger");
var navScrim = document.querySelector(".nav-scrim");

function setMenuState(open) {
  body.classList.toggle("nav-menu-open", open);
  if (navBurger) {
    navBurger.setAttribute("aria-label", t(open ? "CloseNavigation" : "ToggleNavigation"));
  }
}

function closeMenu() {
  if (!navPanel || !navPanel.classList.contains("show")) {
    return;
  }
  if (window.bootstrap && window.bootstrap.Collapse) {
    window.bootstrap.Collapse.getOrCreateInstance(navPanel).hide();
  }
}

if (navPanel && navBurger) {
  navPanel.addEventListener("show.bs.collapse", function () {
    setMenuState(true);
  });
  navPanel.addEventListener("hide.bs.collapse", function () {
    setMenuState(false);
  });

  if (navScrim) {
    navScrim.addEventListener("click", function () {
      closeMenu();
      navBurger.focus();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && body.classList.contains("nav-menu-open")) {
      closeMenu();
      navBurger.focus();
    }
  });

  navPanel.querySelectorAll(".nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      closeMenu();
    });
  });

  /* a wide window shows the links in the bar, so the menu state must not linger */
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 992) {
      setMenuState(false);
    }
  });

  /* the label follows the page language */
  document.addEventListener("rahlat:lang", function () {
    setMenuState(body.classList.contains("nav-menu-open"));
  });
}

/* ---------- search and filters on the sites grid (index.html) ---------- */

var filterBar = document.getElementById("siteFilters");
var searchField = document.getElementById("siteSearch");
var searchClear = document.getElementById("siteSearchClear");
var govSelect = document.getElementById("filterGovernorate");
var typeSelect = document.getElementById("filterType");
var filterCount = document.getElementById("filterCount");
var filterLive = document.getElementById("filterLive");
var emptyState = document.getElementById("siteEmpty");
var resetButton = document.getElementById("filterReset");

/* Arabic is searched the way people type it: without the harakat, and with
   the alef, yeh, waw and teh-marbuta spellings treated as the same letter */
function fold(value) {
  var text = String(value || "").toLowerCase();
  text = text.replace(/[\u064B-\u0652\u0670\u0640]/g, "");
  text = text
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ئ/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ة/g, "ه");
  return text;
}

/* a site is found by its name, its place, its type or its governorate, in
   either language, so an Arabic word also works while the page is in English */
function siteHaystack(site) {
  var parts = [];
  ["en", "ar"].forEach(function (lang) {
    parts.push(site.name[lang], site.location[lang]);
    parts.push(labelFor("Gov", site.governorate, lang));
    parts.push(labelFor("Type", site.type, lang));
  });
  parts.push(site.slug.replace(/-/g, " "));
  return fold(parts.join(" "));
}

function matchesFilters(site) {
  if (filters.governorate && site.governorate !== filters.governorate) {
    return false;
  }
  if (filters.type && site.type !== filters.type) {
    return false;
  }
  var tokens = fold(filters.query).split(/\s+/).filter(Boolean);
  if (!tokens.length) {
    return true;
  }
  var hay = siteHaystack(site);
  return tokens.every(function (token) {
    return hay.indexOf(token) !== -1;
  });
}

function optionHtml(value, label) {
  return '<option value="' + escapeHtml(value) + '">' + escapeHtml(label) + "</option>";
}

function uniqueKeys(key) {
  var seen = [];
  if (!Array.isArray(window.SITES)) {
    return seen;
  }
  window.SITES.forEach(function (site) {
    if (site[key] && seen.indexOf(site[key]) === -1) {
      seen.push(site[key]);
    }
  });
  return seen;
}

/* the governorates keep their travel order: Cairo, Giza, Alexandria, Luxor, Aswan */
var GOV_ORDER = ["cairo", "giza", "alexandria", "luxor", "aswan"];

function fillFilterOptions() {
  if (!govSelect || !typeSelect || !Array.isArray(window.SITES)) {
    return;
  }
  var govs = uniqueKeys("governorate").sort(function (a, b) {
    return GOV_ORDER.indexOf(a) - GOV_ORDER.indexOf(b);
  });
  var types = uniqueKeys("type").sort();

  var govHtml = optionHtml("", t("FilterAllGovernorates"));
  govs.forEach(function (key) {
    govHtml += optionHtml(key, labelFor("Gov", key));
  });
  govSelect.innerHTML = govHtml;
  govSelect.value = filters.governorate;

  var typeHtml = optionHtml("", t("FilterAllTypes"));
  types.forEach(function (key) {
    typeHtml += optionHtml(key, labelFor("Type", key));
  });
  typeSelect.innerHTML = typeHtml;
  typeSelect.value = filters.type;
}

function updateFilterUi(shown) {
  var total = Array.isArray(window.SITES) ? window.SITES.length : 0;
  var text = t("ResultsCount").replace("{count}", String(shown.length)).replace("{total}", String(total));
  if (filterCount) {
    filterCount.textContent = text;
  }
  /* the same line is announced to screen readers without moving the focus */
  if (filterLive) {
    filterLive.textContent = text;
  }
  if (emptyState) {
    emptyState.hidden = shown.length !== 0;
  }
  var active = Boolean(filters.query || filters.governorate || filters.type);
  if (resetButton) {
    resetButton.hidden = !active;
  }
  if (searchClear) {
    searchClear.hidden = !filters.query;
  }
  if (filterBar) {
    filterBar.classList.toggle("is-filtering", active);
  }
  /* the search box sits in the hero, a screen above the grid, so what it found
     is said up there too, with the way down to the results */
  var heroStatus = document.getElementById("heroSearchStatus");
  if (heroStatus) {
    heroStatus.hidden = !active;
    var heroCount = document.getElementById("heroSearchCount");
    if (heroCount) {
      heroCount.textContent = text;
    }
  }
  /* the featured sites lead the page only when the whole grid is on show */
  setFeaturedHidden(active);
}

/* hiding the featured block moves everything below it up the page, which would
   yank the search box out of view while someone is typing in it. The bar is
   measured on screen before and after the change and the scroll is moved by
   exactly that much, so it stays where the reader put it: the correction is
   whatever the browser did not already do itself. */
function setFeaturedHidden(hide) {
  var featured = document.getElementById("featured");
  if (!featured || featured.hidden === hide) {
    return;
  }
  var anchor = document.getElementById("siteFilters");
  if (!anchor) {
    featured.hidden = hide;
    return;
  }

  var before = anchor.getBoundingClientRect().top;
  featured.hidden = hide;
  var delta = anchor.getBoundingClientRect().top - before;

  if (Math.abs(delta) < 1) {
    return;
  }

  /* the focused search box turns on the smooth scroll in Bootstrap, and this
     correction should not glide */
  var root = document.documentElement;
  var previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo(0, Math.max(0, window.scrollY + delta));
  root.style.scrollBehavior = previous;
}

function applyFilters() {
  if (!Array.isArray(window.SITES)) {
    return;
  }
  var shown = window.SITES.filter(matchesFilters);
  renderSiteCards(shown);
  updateFilterUi(shown);
}

/* the way down from the hero search to the grid it filtered */
function jumpToResults() {
  var target = document.getElementById("sites") || document.getElementById("siteGrid");
  if (!target) {
    return;
  }
  /* the bar is sticky, so the section stops just under it */
  var top = target.getBoundingClientRect().top + (window.pageYOffset || 0) - 84;
  window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion() ? "auto" : "smooth" });
  if (target.getAttribute("tabindex") === "-1") {
    /* the results are where the reading continues, so the focus goes with them;
       preventScroll keeps the smooth scroll running underneath */
    target.focus({ preventScroll: true });
  }
}

/* the search box lives in the hero: after a reset from the results header the
   page may be scrolled well past it, and pulling the focus onto a field the
   reader cannot see would move their attention off screen */
function focusSearchIfVisible() {
  if (!searchField) {
    return;
  }
  var rect = searchField.getBoundingClientRect();
  var height = window.innerHeight || document.documentElement.clientHeight;
  if (rect.bottom > 0 && rect.top < height) {
    searchField.focus({ preventScroll: true });
  }
}

function clearSearch() {
  filters.query = "";
  if (searchField) {
    searchField.value = "";
  }
  applyFilters();
  focusSearchIfVisible();
}

function resetFilters() {
  filters.query = "";
  filters.governorate = "";
  filters.type = "";
  if (searchField) {
    searchField.value = "";
  }
  if (govSelect) {
    govSelect.value = "";
  }
  if (typeSelect) {
    typeSelect.value = "";
  }
  applyFilters();
  focusSearchIfVisible();
}

if (searchField) {
  searchField.addEventListener("input", function () {
    filters.query = searchField.value;
    applyFilters();
  });
  searchField.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && searchField.value) {
      event.preventDefault();
      event.stopPropagation();
      clearSearch();
    }
    if (event.key === "Enter") {
      event.preventDefault();
      jumpToResults();
    }
  });
}

if (searchClear) {
  searchClear.addEventListener("click", clearSearch);
}

var heroJump = document.getElementById("heroSearchJump");
if (heroJump) {
  heroJump.addEventListener("click", jumpToResults);
}

if (govSelect) {
  govSelect.addEventListener("change", function () {
    filters.governorate = govSelect.value;
    applyFilters();
  });
}

if (typeSelect) {
  typeSelect.addEventListener("change", function () {
    filters.type = typeSelect.value;
    applyFilters();
  });
}

if (resetButton) {
  resetButton.addEventListener("click", resetFilters);
}

var emptyReset = document.getElementById("siteEmptyReset");
if (emptyReset) {
  emptyReset.addEventListener("click", resetFilters);
}

/* the search box and the two menus follow a language switch */
document.addEventListener("rahlat:lang", function () {
  if (searchField) {
    searchField.setAttribute("aria-label", t("SearchLabel"));
    searchField.setAttribute("placeholder", t("SearchPlaceholder"));
  }
  if (searchClear) {
    searchClear.setAttribute("aria-label", t("SearchClear"));
  }
});

/* ---------- the heart buttons, on every page that shows a site ---------- */

document.addEventListener("click", function (event) {
  var button = event.target && event.target.closest ? event.target.closest("[data-fav-slug]") : null;
  if (!button) {
    return;
  }
  event.preventDefault();
  setFavorite(button.getAttribute("data-fav-slug"), !isFavorite(button.getAttribute("data-fav-slug")));
});

document.addEventListener("rahlat:favorites", function () {
  updateFavCount();
  document.querySelectorAll("[data-fav-slug]").forEach(function (button) {
    var slug = button.getAttribute("data-fav-slug");
    var saved = isFavorite(slug);
    var label = favLabel(slug);
    button.setAttribute("aria-pressed", saved ? "true" : "false");
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
    button.classList.toggle("is-saved", saved);
  });
});

document.addEventListener("rahlat:lang", updateFavCount);

/* ---------- back to the top ----------
   the button waits until the first screen is behind you. The arrow is drawn
   here rather than borrowed from the icon font, which swaps every <i> for an
   <svg> while the page loads and this button is made after that has happened. */

var TOP_ARROW_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
  '<path d="M12 19V6M12 6l-6 6M12 6l6 6" fill="none" stroke="currentColor" stroke-width="2.2" ' +
  'stroke-linecap="round" stroke-linejoin="round"/></svg>';

function initBackToTop() {
  if (document.querySelector(".to-top")) {
    return;
  }
  var button = document.createElement("button");
  button.type = "button";
  button.className = "to-top";
  button.hidden = true;
  button.innerHTML = TOP_ARROW_SVG;
  document.body.appendChild(button);

  function label() {
    button.setAttribute("aria-label", t("BackToTop"));
    button.setAttribute("title", t("BackToTop"));
  }
  label();

  var queued = false;
  function sync() {
    queued = false;
    var offset = window.pageYOffset || document.documentElement.scrollTop || 0;
    var show = offset > Math.max(420, window.innerHeight * 0.8);
    if (show === !button.hidden) {
      return;
    }
    button.hidden = !show;
  }
  function queue() {
    if (queued) {
      return;
    }
    queued = true;
    window.requestAnimationFrame(sync);
  }

  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);

  button.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion() ? "auto" : "smooth" });
    var skip = document.querySelector(".skip-link");
    if (skip) {
      skip.focus({ preventScroll: true });
    }
  });

  document.addEventListener("rahlat:lang", label);
  sync();
}

/* ---------- the soft hand-off between pages ----------
   a veil in the page's own background colour fades away as a page arrives and
   fades in on the way out, so moving between pages reads as a dissolve. The
   veil never takes a click, and it is not made at all when the reader asked
   for reduced motion. */

function initPageFade() {
  if (reduceMotion() || document.querySelector(".page-veil")) {
    return;
  }
  var veil = document.createElement("div");
  veil.className = "page-veil is-covering";
  veil.setAttribute("aria-hidden", "true");
  document.body.appendChild(veil);

  /* two frames, so the covering state is painted before it is taken away */
  window.requestAnimationFrame(function () {
    window.requestAnimationFrame(function () {
      veil.classList.remove("is-covering");
    });
  });

  /* a page restored from the back/forward cache does not run this again */
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
      veil.classList.remove("is-covering");
    }
  });

  function fadesOnArrival(link) {
    var href = link.getAttribute("href") || "";
    if (!href || href.charAt(0) === "#") {
      return false;
    }
    if (link.hasAttribute("download") || link.hasAttribute("data-no-fade")) {
      return false;
    }
    if (link.target && link.target !== "_self") {
      return false;
    }
    var url;
    try {
      url = new URL(href, window.location.href);
    } catch (error) {
      return false;
    }
    if (url.protocol !== window.location.protocol || url.host !== window.location.host) {
      return false;
    }
    /* a jump inside this page is the browser's own smooth scroll */
    if (url.pathname === window.location.pathname && url.search === window.location.search) {
      return false;
    }
    return true;
  }

  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0) {
      return;
    }
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    var link = event.target && event.target.closest ? event.target.closest("a[href]") : null;
    if (!link || !fadesOnArrival(link)) {
      return;
    }
    event.preventDefault();
    veil.classList.add("is-covering");
    window.setTimeout(function () {
      window.location.href = link.href;
    }, 190);
  });
}

/* ---------- "near me": the five heritage sites closest to the visitor (index.html) ----------
   The button in the hero asks the browser where the visitor is. With a fix, the
   five nearest sites come back with the distance to each, nearest first, each
   one a link to its own page. With no fix — the permission refused, no signal,
   or a browser that has no geolocation at all — the panel says so in plain
   words and offers the governorates instead: the same five sites, measured from
   the middle of the chosen governorate, so the button never leads to a dead end. */

var nearButton = document.getElementById("nearMeBtn");
var nearPanel = document.getElementById("nearPanel");
var nearList = document.getElementById("nearList");
var nearStatus = document.getElementById("nearStatus");
var nearFallback = document.getElementById("nearFallback");
var nearGov = document.getElementById("nearGov");
var nearClose = document.getElementById("nearClose");
var nearGovGo = document.getElementById("nearGovGo");
var nearRetry = document.getElementById("nearRetry");

/* the panel always shows this many; the dictionary says "five" in words in
   both languages, because an Arabic-Indic ٥ is a ring that reads as a zero at
   this size. Change one and change the other. */
var NEAR_COUNT = 5;
var nearOrigin = null;   /* the point the distances are measured from */
var nearFromGov = "";    /* the governorate key, when that point is its middle */
var nearBusy = false;

/* the distance over the earth's surface, in kilometres: the haversine formula,
   which is close enough over a country and needs no library */
function distanceKm(from, to) {
  var earth = 6371;
  var toRad = Math.PI / 180;
  var dLat = (to.lat - from.lat) * toRad;
  var dLng = (to.lng - from.lng) * toRad;
  var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(from.lat * toRad) * Math.cos(to.lat * toRad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 2 * earth * Math.asin(Math.min(1, Math.sqrt(h)));
}

/* the number is written the way the rest of the page writes numbers: Arabic
   digits on the Arabic page, Latin digits on the English one */
function formatDistance(km) {
  var locale = currentLang === "ar" ? "ar-EG" : "en-GB";
  var unit = currentLang === "ar" ? " كم" : " km";
  if (km < 1) {
    var metres = Math.max(10, Math.round(km * 1000 / 10) * 10);
    return new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(metres) +
      (currentLang === "ar" ? " م" : " m");
  }
  var digits = km < 100 ? 1 : 0;
  return new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format(km) + unit;
}

/* every site with a point on the map, sorted by how far it is */
function sitesByDistance(origin) {
  var rows = [];
  (window.SITES || []).forEach(function (site) {
    if (!site.coords) {
      return;
    }
    rows.push({ site: site, km: distanceKm(origin, site.coords) });
  });
  rows.sort(function (a, b) {
    return a.km - b.km;
  });
  return rows.slice(0, NEAR_COUNT);
}

/* the middle of a governorate is worked out from the sites in it, so there is
   no second list of places to keep in step with JS/sites.js */
function governorateCentre(key) {
  var lat = 0;
  var lng = 0;
  var count = 0;
  (window.SITES || []).forEach(function (site) {
    if (site.governorate !== key || !site.coords) {
      return;
    }
    lat += site.coords.lat;
    lng += site.coords.lng;
    count += 1;
  });
  return count ? { lat: lat / count, lng: lng / count } : null;
}

function nearRowHtml(row) {
  var site = row.site;
  var url = "site.html?slug=" + encodeURIComponent(site.slug);
  var name = escapeHtml(site.name[currentLang]);
  var meta = escapeHtml(typeLabel(site) + " · " + governorateLabel(site));
  return '<li class="near-item">' +
      '<a class="near-item__link" href="' + url + '">' +
        '<span class="near-item__name">' + name + '</span>' +
        '<span class="near-item__meta">' + meta + '</span>' +
        '<span class="near-item__distance">' + escapeHtml(formatDistance(row.km)) + '</span>' +
      '</a>' +
    '</li>';
}

/* the list is drawn from nearOrigin every time, so a language switch only has
   to call this again and the names, the type labels and the numbers all follow */
function paintNear() {
  if (!nearList) {
    return;
  }
  if (!nearOrigin) {
    nearList.innerHTML = "";
    return;
  }
  var rows = sitesByDistance(nearOrigin);
  var html = "";
  rows.forEach(function (row) {
    html += nearRowHtml(row);
  });
  nearList.innerHTML = html;
  if (nearStatus) {
    nearStatus.textContent = rows.length
      ? (nearFromGov
        ? t("NearFromGov").replace("{gov}", labelFor("Gov", nearFromGov))
        : t("NearFromYou"))
      : t("NearEmpty");
  }
}

function fillNearGovernorates() {
  if (!nearGov || !Array.isArray(window.SITES)) {
    return;
  }
  var govs = uniqueKeys("governorate").sort(function (a, b) {
    return GOV_ORDER.indexOf(a) - GOV_ORDER.indexOf(b);
  });
  var html = optionHtml("", t("NearPickGov"));
  govs.forEach(function (key) {
    html += optionHtml(key, labelFor("Gov", key));
  });
  nearGov.innerHTML = html;
  nearGov.value = nearFromGov || "";
}

function openNear() {
  if (!nearPanel) {
    return;
  }
  var wasHidden = nearPanel.hidden;
  nearPanel.hidden = false;
  if (nearButton) {
    nearButton.setAttribute("aria-expanded", "true");
  }
  if (!wasHidden) {
    return;
  }
  /* the panel is under the hero, and the bar is sticky, so it stops just under
     it: the same measurement the way down to the results uses */
  var top = nearPanel.getBoundingClientRect().top + (window.pageYOffset || 0) - 84;
  window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion() ? "auto" : "smooth" });
}

function closeNear() {
  if (!nearPanel || nearPanel.hidden) {
    return;
  }
  nearPanel.hidden = true;
  if (nearButton) {
    nearButton.setAttribute("aria-expanded", "false");
    nearButton.focus({ preventScroll: true });
  }
}

/* the browser gave no location: say so, and put the governorates in its place */
function showNearFallback() {
  nearOrigin = null;
  nearFromGov = "";
  if (nearList) {
    nearList.innerHTML = "";
  }
  if (nearStatus) {
    nearStatus.textContent = "";
  }
  if (nearFallback) {
    nearFallback.hidden = false;
  }
  fillNearGovernorates();
  openNear();
  if (nearGov) {
    nearGov.focus({ preventScroll: true });
  }
}

function setNearBusy(busy) {
  nearBusy = busy;
  if (!nearButton) {
    return;
  }
  nearButton.classList.toggle("is-busy", busy);
  if (busy) {
    nearButton.setAttribute("aria-busy", "true");
  } else {
    nearButton.removeAttribute("aria-busy");
  }
}

function askForLocation() {
  if (!nearButton || nearBusy) {
    return;
  }
  if (!navigator.geolocation) {
    /* an old browser, or one where the API is switched off */
    showNearFallback();
    return;
  }
  setNearBusy(true);
  if (nearFallback) {
    nearFallback.hidden = true;
  }
  if (nearStatus) {
    nearStatus.textContent = t("NearLocating");
  }
  openNear();

  navigator.geolocation.getCurrentPosition(function (position) {
    setNearBusy(false);
    nearOrigin = { lat: position.coords.latitude, lng: position.coords.longitude };
    nearFromGov = "";
    if (nearFallback) {
      nearFallback.hidden = true;
    }
    paintNear();
  }, function () {
    /* refused, timed out, or no fix: the reason does not change what the
       visitor needs next */
    setNearBusy(false);
    showNearFallback();
  }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
}

/* the governorate the visitor picked stands in for their position */
function useGovernorate() {
  if (!nearGov) {
    return;
  }
  var key = nearGov.value;
  if (!key) {
    nearGov.focus();
    return;
  }
  var centre = governorateCentre(key);
  if (!centre) {
    return;
  }
  nearOrigin = centre;
  nearFromGov = key;
  paintNear();
}

if (nearButton) {
  nearButton.addEventListener("click", function () {
    if (!nearPanel || nearPanel.hidden) {
      askForLocation();
    } else {
      closeNear();
    }
  });
}

if (nearClose) {
  nearClose.addEventListener("click", closeNear);
}

if (nearGovGo) {
  nearGovGo.addEventListener("click", useGovernorate);
}

if (nearGov) {
  nearGov.addEventListener("change", useGovernorate);
}

if (nearRetry) {
  nearRetry.addEventListener("click", askForLocation);
}

/* the panel follows a language switch: the option labels, the line above the
   list, the site names and the way the numbers are written */
document.addEventListener("rahlat:lang", function () {
  if (!nearPanel || nearPanel.hidden) {
    return;
  }
  fillNearGovernorates();
  if (nearOrigin) {
    paintNear();
  } else if (nearBusy && nearStatus) {
    nearStatus.textContent = t("NearLocating");
  }
});

/* ---------- the page-load animation ---------- */

/* The loader is "Loader" by xXJollyHAKERXx on uiverse.io
   (https://uiverse.io/xXJollyHAKERXx/lucky-falcon-75). Its markup is the first
   thing in each page's body and its look lives in CSS/style.css; this only
   decides when it is on the screen. It fades in when the page is still loading after
   150ms, so a quick load never flashes it, and it leaves on the load event or
   at 2.5s, whichever comes first, so a slow or failed resource can never hold
   the page back. */
function initPageLoader() {
  var loader = document.getElementById("page-loader");

  if (!loader) {
    return;
  }

  /* both deadlines count from the start of the navigation rather than from
     this line, so a script that arrives late does not hold the loader longer */
  var started = window.performance && window.performance.now ? window.performance.now() : 0;
  var shown = false;
  var finished = false;
  var showTimer = 0;
  var escapeTimer = 0;

  function show() {
    if (finished || shown) {
      return;
    }
    shown = true;
    loader.classList.add("is-visible");
  }

  function remove() {
    if (loader.parentNode) {
      loader.parentNode.removeChild(loader);
    }
  }

  function hide() {
    if (finished) {
      return;
    }
    finished = true;
    window.clearTimeout(showTimer);
    window.clearTimeout(escapeTimer);
    loader.classList.remove("is-visible");
    /* the fade-out is 0.22s; the node leaves once it has played */
    window.setTimeout(remove, reduceMotion() ? 0 : 240);
  }

  showTimer = window.setTimeout(show, Math.max(0, 150 - started));
  escapeTimer = window.setTimeout(hide, Math.max(0, 2500 - started));

  if (document.readyState === "complete") {
    hide();
  } else {
    window.addEventListener("load", hide);
  }

  /* a page taken from the back/forward cache is already loaded */
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
      hide();
    }
  });
}

/* the first language pass runs before the search box exists, so the grid and
   the two menus are filled here, once every element is in hand. The owner's
   own photos (JS/photos.js) are asked for first, so the cards are painted once
   with the right picture rather than twice */
function firstPaint() {
  fillFilterOptions();
  applyFilters();
  updateFavCount();
  renderStats();
  renderFeatured();
  revealTargets();
}

var photosReady = window.RahlatPhotos && window.RahlatPhotos.ready;
if (photosReady && typeof photosReady.then === "function") {
  photosReady.then(firstPaint);
} else {
  firstPaint();
}

/* a photo that arrives after the page was painted swaps itself in */
document.addEventListener("rahlat:sitephotos", function () {
  applyFilters();
  renderFeatured();
});

/* the homepage blocks and the fade-up, once every element is in hand */
initReveal();
revealTargets();

/* the photos already in the page, and the two things every page carries */
applyPlaceholders(document);
initBackToTop();
initPageFade();

/* the page-load animation goes last: by now the page is parsed */
initPageLoader();

/* ---- the four photographs behind the opening --------------------------------
   They take turns, one at a time, each fading into the next. Only the first is
   requested with the page: the others are fetched just before they are shown,
   so the first screen still paints on one picture. The credit on the photo
   names the photograph that is showing, in the language the visitor is
   reading, so the picture and its credit are never out of step. */
var heroShots = [
  {
    place: { en: "The Sphinx and the third pyramid, Giza", ar: "أبو الهول والهرم الثالث، الجيزة" },
    placeShort: { en: "Sphinx, Giza", ar: "أبو الهول، الجيزة" },
    author: "Hesham Ebaid",
    href: "https://commons.wikimedia.org/wiki/File:Sphinx_with_the_third_pyramid.jpg",
    licence: "CC0",
    licenceHref: "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  {
    place: { en: "Sultan Hassan and Al-Rifa'i mosques, Cairo", ar: "جامع السلطان حسن والرفاعي، القاهرة" },
    placeShort: { en: "Sultan Hassan mosque", ar: "جامع السلطان حسن" },
    author: { en: "site archive", ar: "أرشيف الموقع" }
  },
  {
    place: { en: "Temple of Hatshepsut, Deir el-Bahari", ar: "معبد حتشبسوت، الدير البحري" },
    placeShort: { en: "Hatshepsut's temple", ar: "معبد حتشبسوت" },
    author: "Vyacheslav Argenberg",
    href: "https://commons.wikimedia.org/wiki/File:Temple_of_Hatshepsut,_Deir_el-Bahari,_Luxor,_Egypt.jpg",
    licence: "CC BY 4.0",
    licenceHref: "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    place: { en: "Lanterns in a historic Cairo market", ar: "فوانيس في سوق تاريخي بالقاهرة" },
    placeShort: { en: "Khan el-Khalili", ar: "خان الخليلي" },
    author: { en: "site archive", ar: "أرشيف الموقع" }
  }
];

(function initHeroSlideshow() {
  var media = document.querySelector(".hero-media");
  if (!media) return;
  var layers = media.querySelectorAll(".hero-media__shot");
  var credit = document.getElementById("heroCredit");
  if (!layers.length) return;

  var at = 0;
  var timer = null;
  var HOLD_MS = 7000;
  var reduced = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

  function pick(value) {
    if (!value) return "";
    return typeof value === "string" ? value : (value[currentLang] || value.en || "");
  }

  function creditHtml(i) {
    var shot = heroShots[i] || heroShots[0];
    var label = (translate[currentLang] && translate[currentLang].HeroCreditsLabel) || "Hero photo";
    var author = pick(shot.author);
    // a phone gets the short place name, so the credit stays on one line
    var out = '<span class="hero-credit__label">' + escapeHtml(label) + ":</span> " +
      '<span class="hero-credit__place">' +
        '<span class="hero-credit__place--long">' + escapeHtml(pick(shot.place)) + "</span>" +
        '<span class="hero-credit__place--short">' + escapeHtml(pick(shot.placeShort) || pick(shot.place)) + "</span>" +
      "</span> — ";
    if (shot.href) {
      out += '<a href="' + shot.href + '" target="_blank" rel="noopener">' + escapeHtml(author) + "</a>";
    } else {
      out += '<span class="hero-credit__archive">' + escapeHtml(author) + "</span>";
    }
    if (shot.licence) {
      out += ' · <a href="' + shot.licenceHref + '" target="_blank" rel="noopener">' +
        escapeHtml(shot.licence) + "</a>";
    }
    return out;
  }

  function renderCredit() {
    if (credit) credit.innerHTML = creditHtml(at);
  }

  /* the next picture is asked for only when it is nearly needed */
  function load(i) {
    var layer = layers[i];
    if (!layer) return;
    var src = layer.getAttribute("data-src");
    if (src && !layer.getAttribute("src")) layer.setAttribute("src", src);
  }

  function show(i) {
    at = ((i % layers.length) + layers.length) % layers.length;
    for (var k = 0; k < layers.length; k++) {
      layers[k].classList.toggle("is-active", k === at);
    }
    renderCredit();
  }

  function stop() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  function start() {
    stop();
    if (layers.length < 2 || (reduced && reduced.matches)) return;
    timer = window.setInterval(function () {
      var next = (at + 1) % layers.length;
      load(next);
      show(next);
    }, HOLD_MS);
  }

  /* the first hand-over is prefetched once the page is quiet */
  var whenIdle = window.requestIdleCallback || function (fn) { return window.setTimeout(fn, 2000); };
  whenIdle(function () {
    load((at + 1) % layers.length);
  });

  show(0);
  start();

  /* a background tab keeps its place; coming back does not restart the wait */
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else start();
  });

  /* the credit is written in the visitor's language */
  document.addEventListener("rahlat:lang", renderCredit);

  if (reduced && reduced.addEventListener) {
    reduced.addEventListener("change", function () {
      if (reduced.matches) {
        stop();
        show(0);
      } else {
        start();
      }
    });
  }
})();
