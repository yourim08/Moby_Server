import { Module } from '@nestjs/common';
import { GroupController } from './group..controller';
import { GroupService } from './group..service';
import { FirebaseModule } from '../firebase/firebase.module';


@Module({
  imports: [FirebaseModule], 
  controllers: [GroupController],
  providers: [GroupService]
})
export class GroupModule {}
