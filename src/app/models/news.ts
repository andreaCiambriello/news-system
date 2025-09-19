interface Attachement {
    id: string;
    caption?: string | null;
    url?: string | null;
}

interface TypologyTagFlat {
    id: number;
    name?: string | null;
}

interface SelectListItem {
    id: number;
    label?: string | null;
}

interface PlaceMobileBase {
    name?: string | null;
    address?: string | null;
    latitude: number;
    longitude: number;
    placeTypes?: Array<SelectListItem> | null;
    mainImageAttachment?: Attachement | null;
    likes?: number | null;
    liked?: boolean | null;
    highlighted?: boolean | null;
    tags?: Array<TypologyTagFlat> | null;
    id: number;
}

export interface NewsMobileBaseContinuationTokenFilterResult {
    continuationToken?: string | null;
    items: Array<NewsMobileBase>;
}

export interface NewsMobileBase {
  title?: string | null;
  creationDate: string;
  endDate?: string | null;
  mainImageAttachment?: Attachement | null;
  newsType?: string | null;
  highlighted: boolean;
  likes?: number | null;
  liked?: boolean | null;
  tags?: Array<TypologyTagFlat> | null;
  id: number;
}

export interface NewsMobile extends NewsMobileBase {
    shortDescription?: string | null;
    progressiveNumber?: string | null;
    content?: string | null;
    imagesAttachments?: Array<Attachement> | null;
    videosAttachments?: Array<Attachement> | null;
    attachments?: Array<Attachement> | null;
    argumentTypes?: Array<string> | null;
    places?: Array<PlaceMobileBase> | null;
    source?: string | null;
    publicPeopleIds?: Array<number> | null;
    organizationUnitsIds?: Array<number> | null;
    publicDocumentsIds?: Array<number> | null;
    datasetsIds?: Array<number> | null;
}

