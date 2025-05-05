import { Component, Inject, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { map, Observable, startWith } from 'rxjs';
import { SharePermissionEnum } from 'src/app/model/enum/share-permission-enum';
import { IUserList } from 'src/app/model/users';
import { UserService } from 'src/app/service/user-service.service';

@Component({
  selector: 'app-share-campaign-modal',
  templateUrl: './share-campaign-modal.component.html',
  styleUrls: ['./share-campaign-modal.component.scss']
})
export class ShareCampaignModalComponent  implements OnInit {
   

  searchUser = new FormControl('');
  filteredUser!: Observable<any[]>;
  userList: any[] = [];
  invitedUserList: any[] = [];
  selectedUser!: any | null;
  deSelectUserList: any[] = [];
  campaignId = this.router.url.split('/')[2];

  expand: boolean = false;

  shareAccess = [
    {
      label: 'Super Admin',
      access:'can delete,edit settings',
      value: 1
    },
    {
      label: 'Admin',
      access: 'can edit settings,add users',
      value:2
    },
    {
      label: 'Editor',
      access: 'can edit,pause and share',
      value:4

    },
    {
      label: 'Viewer',
      access:'can read am=nd comment',
      value: 5
    },
   
  ]
  mailSelectionVisibility: boolean = false

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef: MatDialogRef<ShareCampaignModalComponent>,
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.getUserList()
    this.getSharedUserList()
    this.expand = false;

    this.searchUser.valueChanges.subscribe((value : any) => {
      const splittedValue = value.split('.')
      if (
        value.includes('@') &&
        splittedValue[0]?.length > 2 &&
        splittedValue[1]?.length >= 2 &&
        splittedValue.length >= 2 &&
        !splittedValue[1].includes(',') &&
        !splittedValue[0].includes(',')
      ) {
        this.mailSelectionVisibility = true
      } else {
        this.mailSelectionVisibility = false
      }
    })

   
    
  }

  inviteUserByEmail() {
    
    let email = this.searchUser.value
    let userObj = localStorage.getItem('usrCompObj') ?JSON.parse(localStorage.getItem('usrCompObj') || '') : '';


    this.invitedUserList.push({
        role: SharePermissionEnum.VIEWER,
        emailId: this.searchUser.value
    })

    const payload = {
      campaignId: this.campaignId,
      userId: userObj.userId,
      companyId: userObj.companyId,
      link: `https://blaze.alore.io/campaign-detail/${this.campaignId}`,
      guestEmail: email
    }

      this.userService.shareCampaignWithEmail(payload)
      .subscribe((resp : any) => {
        if (resp.responseCodeJson.code === 200) {
          this.getSharedUserList()
        }
      })
    
    this.searchUser.setValue('')
    this.getUserList()
  }


  inviteUser(userData: IUserList) {
    const isUserAlreadyExist = this.invitedUserList.filter((data:any) => {
      return data.userId === userData.userId
    })

    if (!isUserAlreadyExist.length) {
      const payload = [{
        sharedWithId: userData.userId,
        role: SharePermissionEnum.VIEWER
      }]

      this.userService.shareCampaign(payload,this.data.campaignId)
        .subscribe((resp: any) => {
          if (resp.responseCodeJson.code === 200) {
            this.getSharedUserList()
          }
        })
    }
    this.searchUser.setValue('')
  }

  getUserList() {
    this.userService.getAllUser().subscribe((resp: any) => {
      if (resp.responseCodeJson.code === 200) {
        this.userList = resp.list
      }
      this.filteredUser = this.searchUser.valueChanges.pipe(
        startWith(''),
        map(state => (state ? this.filterUser(state) : this.userList.slice())),
      );
    })
  }

  getSharedUserList() {
    this.userService.getSharedUserList(this.data.campaignId).subscribe(
      (resp: any) => {
        if (resp.responseCodeJson.code === 200) {
          this.invitedUserList = []
          resp.list.forEach((obj: any) => {
            this.invitedUserList.push({
              ...obj,
              role: obj.role.toString(),
              isUserSelected: true
            })
          })
        }
      }
    )
  }

  updateUserPermission() {
    const payload: any = this.invitedUserList.map((obj: any) => {
      return {
        permissionId: obj.permissionId,
        role: obj.role
      }
    })
    this.userService.updateUserPermission(payload).subscribe((resp: any) => {
      if (resp.responseCodeJson.code === 200) {
        this.dialogRef.close('success')
      }
    })

  }



  filterUser(value: string): IUserList[] {
    const filterValue = value.toLowerCase();

    return this.userList.filter(user =>
      user.useremailid.toLowerCase().includes(filterValue)
    );
  }

  getUserLabel(userLabel: string) {
    if (userLabel.trim()) {
      return userLabel.substring(0, 2)
    } else {
      return ''
    }
  }


  getRoleLabel(label: string) {
    switch (label) {
      case SharePermissionEnum.SUPERADMIN:
        return 'Super Admin'
        break;
      case SharePermissionEnum.ADMIN:
        return 'Admin'
        break;
      case SharePermissionEnum.EDITOR:
        return 'Editor'
     
      case SharePermissionEnum.VIEWER:
        return 'Viewer'
        break;

      default:
        return ''
        break;
    }
  }

  selectUser(data: number) {
    this.expand = !this.expand;
    const selectedUser: any = this.invitedUserList.filter((obj: any) => {
      return obj.permissionId === this.selectedUser?.permissionId
    })
    selectedUser[0].role = data.toString()
    this.selectedUser = null
  }

  sendDeselectedUserList() {

    if (this.deSelectUserList.length > 0)
      this.userService.unshareTeammates(this.deSelectUserList).subscribe((resp:any) => { });

  }

  selectValue(userData: any) {

    if (userData.isUserSelected) {
      userData['campaignId'] = this.campaignId;
      this.deSelectUserList.push(userData);
    }

    else {
      this.deSelectUserList = this.deSelectUserList.filter((user) => {
        return user.emailId != userData.emailId
      })
    }

  }
}
