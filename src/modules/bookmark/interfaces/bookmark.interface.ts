import { BaseRepositoryInterface } from '@modules/shared/base/base.interface.repository';
import { Bookmark } from '../entities/bookmark.entity';

export type BookmarkRepositoryInterface = BaseRepositoryInterface<Bookmark>;
