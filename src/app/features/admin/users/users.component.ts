import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToastrService } from 'ngx-toastr';
import { CommonService } from '../../../core/services/common.service';
import { UserService } from '../../../core/services/user.service';
import { UserDto } from '../../../shared/models/user';

@Component({
  selector: 'app-users',
  imports: [CommonModule,ReactiveFormsModule,FormsModule],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  users: UserDto[] = [];
 selectedFile: File | null = null;
imagePreview: string | ArrayBuffer | null = null;
submitted = false;
loading = false;
  currentPage: number = 1;
  itemsPerPage: number = 5;
  selectedUser: any = null;
  editingUserId: string | null = null;


  constructor(
    private userService: UserService,
    private toastr: ToastrService,
    private snackBar: MatSnackBar,
    private commonService: CommonService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getAllUsers().subscribe(res => {
      this.users = res;
    });
  }

  get paginatedUsers(): UserDto[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.users.slice(startIndex, startIndex + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.users.length / this.itemsPerPage);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) this.currentPage = page;
  }


onFileChange(event: any) {
  const file = event.target.files[0];
  this.selectedFile = file;

  if (file) {
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      this.toastr.error('Invalid file type. Only images are allowed.');
      this.selectedFile = null;
      this.imagePreview = null;
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreview = reader.result;
    };
    reader.readAsDataURL(file);
  }
}

onSubmitUpdate(user: any) {
  this.submitted = true;

  const formData = new FormData();

  // Always send Id
  formData.append('Id', user.id);

  // Only append if value exists (because your backend allows optional updates)
  if (user.fullName) formData.append('FullName', user.fullName);
  if (user.email) formData.append('Email', user.email);
  if (user.contactNumber) formData.append('ContactNumber', user.contactNumber);
  if (user.username) formData.append('Username', user.username);
  if (user.password) formData.append('Password', user.password);
  if (user.roleName) formData.append('RoleName', user.roleName);

  // IsActive is a boolean, but your backend expects it always (non-nullable)
  formData.append('IsActive', user.isActive ? 'true' : 'false');

  // Only append file if selected
  if (this.selectedFile) formData.append('Photo', this.selectedFile);

  // Debug: see what’s being sent
  for (let pair of formData.entries()) {
    console.log(pair[0], pair[1]);
  }

  this.loading = true;
  this.userService.updateUser(formData).subscribe({
    next: (res) => {
      this.toastr.success(res.message || 'User updated successfully');
      this.loadUsers();
      this.loading = false;
      this.imagePreview = null;
      this.selectedFile = null;
    },
    error: (err) => {
      this.toastr.error(err.error?.message || 'Update failed');
      this.loading = false;
    }
  });
}

approve(user: UserDto): void {
  if (!user.isActive) {
    this.loading = true;

    this.userService.approveUser(user).subscribe(
      () => {
        this.toastr.success('User approved successfully');
        this.loadUsers(); // refresh list
        this.loading = false;
      },
      (err) => {
        console.error(err);
        this.toastr.error(err.error?.message || 'Failed to approve user');
        this.loading = false;
      }
    );

  } else {
    this.toastr.info('User already active');
  }
}

// approve(user: UserDto): void {
//   if (!user.isActive) {
//     this.loading = true;

//     this.userService.approveUser(user).subscribe(
//       () => {
//         this.toastr.success('User approved successfully');
//         this.loadUsers(); // refresh list
//         this.loading = false;
//       },
//       () => {
//         this.toastr.error('Failed to approve user');
//         this.loading = false;
//       }
//     );

//   } else {
//     this.toastr.info('User already active');
//   }
// }



  deleteUser(id: string): void {
  console.log("Deleting user with ID:", id); // debug
  if (confirm('Are you sure you want to delete this user?')) {
    this.userService.deleteUser(id).subscribe({
      next: (res) => {
        this.snackBar.open(res.message, 'Close', { duration: 2000 });
        this.loadUsers();
      },
      error: (err) => {
        console.error(err); // full error log
        this.snackBar.open(err.error?.message || 'Error deleting user', 'Close', { duration: 3000 });
      }
    });
  }
}


  getPhotoUrl(photo: string): string {
    return this.commonService.getImageFile(photo);
  }
  // users: UserDto[] = [];


  toggleEdit(userId: string) {
    this.editingUserId = this.editingUserId === userId ? null : userId;
  }

  // isEditing(userId: string): boolean {
  //   return this.editingUserId === userId;
  // }


openPopup(user: any) {
  this.selectedUser = { ...user }; // clone user so editing doesn't break table
}

// closePopup() {
//   this.selectedUser = null;
// }

openEditModal(user: any) {
  this.selectedUser = { ...user }; // clone object
  this.imagePreview = user.photoPath ? this.getPhotoUrl(user.photoPath) : null;
}

closeEditModal() {
  this.selectedUser = null;
  this.imagePreview = null;
}
}
